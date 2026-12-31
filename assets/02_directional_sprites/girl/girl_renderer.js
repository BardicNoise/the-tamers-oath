/* Reference renderer for Girl. No dependencies or network calls.
 * The host supplies loaded Image/Canvas/ImageBitmap objects keyed by layer name,
 * the parsed girl_layers.json, and one reusable 512x512 offscreen buffer.
 * Save equipment IDs, not textures. Resolve atlas assets locally for offline release.
 */
export function drawGirl(ctx, manifest, images, buffer, options) {
  const {x, y, direction='down', pose=0, flipX=false, scale=1,
    equipment={torso:'starter_vest',legs:'starter_trousers',boots:'starter_boots'}}=options;
  if (!manifest.directions.includes(direction) || !Number.isInteger(pose) || pose<0 || pose>3) throw new Error('Invalid girl frame');
  const equipped=(slot,id)=>equipment[slot]===id;
  const hasLegs=equipped('legs','starter_trousers')&&Boolean(images.legs);
  const hasTorso=equipped('torso','starter_vest')&&Boolean(images.torso);
  const hasBoots=equipped('boots','starter_boots')&&Boolean(images.boots);
  const f=key=>manifest.layers[key].frames[direction][pose];
  const layer=(c,key)=>{const k=f(key),i=images[key];if(k&&i)c.drawImage(i,...k.sourceRect,...k.drawRect)};
  const poly=(c,points)=>{if(!points?.length)return false;c.beginPath();c.moveTo(...points[0]);for(const v of points.slice(1))c.lineTo(...v);c.closePath();return true;};
  const baseClipped=(c,points)=>{if(!points)return;c.save();if(poly(c,points)){c.clip();layer(c,'base')}c.restore()};
  if(!images.base) throw new Error('Girl foundation not loaded');
  const b=buffer.getContext('2d'), bx=buffer.width/2, by=buffer.height-12;
  if(buffer.width<350||buffer.height<260) throw new Error('Girl isolated buffer too small');
  b.setTransform(1,0,0,1,0,0);b.globalCompositeOperation='source-over';
  b.clearRect(0,0,buffer.width,buffer.height);
  b.save();b.translate(bx,by);layer(b,'base');
  const bootMask=manifest.baseOcclusion.polygons[direction][pose];
  if(hasBoots&&bootMask){b.globalCompositeOperation='destination-out';if(poly(b,bootMask)){b.fillStyle='#000';b.fill()}b.globalCompositeOperation='source-over'}
  b.restore();
  ctx.save();ctx.translate(x,y);ctx.scale(flipX?-scale:scale,scale);
  ctx.drawImage(buffer,-bx,-by);
  if(hasLegs)layer(ctx,'legs');
  if(hasTorso)layer(ctx,'torso');
  if(hasBoots)layer(ctx,'boots');
  const clips=manifest.sourceClips[direction][pose];
  if(hasTorso){baseClipped(ctx,clips.nearArm);layer(ctx,'shoulderTrim')}
  if(hasTorso)baseClipped(ctx,clips.hair);
  ctx.restore();
}
export function girlAnimationFrame(manifest, direction, moving, elapsedMs) {
  const a=moving?manifest.animations.walk:manifest.animations.idle;
  const frames=moving?((direction==='left'||direction==='right')?a.sideFrames:a.frontBackFrames):a.frames;
  return frames[Math.floor(Math.max(0,elapsedMs)*a.fps/1000)%frames.length];
}
