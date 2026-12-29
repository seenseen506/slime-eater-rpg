import test from "node:test";
import assert from "node:assert/strict";
import {Group,Vector3} from "three";
import {impactStage} from "../app/impact.ts";
import {createMixer,level} from "../app/soundscape.ts";

test("V33 all 12 finisher paths and 66 pairs reuse finite geometry on both rendering tiers",()=>{
 for (const low of [true,false]) {
  const stage=impactStage(new Group(),low),hero=new Vector3(-1.3,.06,0),target=new Vector3(1.4,.06,0);
  const ids=stage.root.children.map(m=>m.geometry.id);
  function sample(cue){
   for(const progress of [.13,.32,.68,.84]){
    stage.update(cue,progress,hero,target,true);
    assert.ok(stage.root.visible);
    for(const m of stage.root.children){
     assert.ok(m.count<=m.instanceMatrix.count);
     assert.ok(m.instanceMatrix.array.subarray(0,16*m.count).every(Number.isFinite));
    }
   }
   stage.update(cue,.32,hero,target,false);assert.equal(stage.root.visible,false);
   stage.update(cue,1,hero,target,true);assert.equal(stage.root.visible,false)
  }
  for(let path=0;path<12;path++){
   for(const type of [-3,-4,-2,-1])sample({type,path,reply:true,guard:type===-2,crit:type===-1});
   for(let secondary=path+1;secondary<12;secondary++)sample({type:-3,path,secondary,fusion:"คู่"});
  }
  assert.deepEqual(stage.root.children.map(m=>m.geometry.id),ids);
 }
});

test("V33 scheduled effects finish, ambience crossfades once per zone, and mute persists",()=>{
 const nodes=[],sources=[],pitches=[];let buffers=0;
 function point(){
  function set(n,t){assert.ok(Number.isFinite(n)&&t>=0);this.value=n;pitches.push(n)}
  return {value:0,setTargetAtTime:set,setValueAtTime:set,linearRampToValueAtTime:set,exponentialRampToValueAtTime:set}
 }
 function node(){
  const n={connect(){},disconnect(){},start(t=0){this.startTime=t;sources.push(this)},stop(t){assert.ok(t>this.startTime);this.endTime=t},threshold:point(),ratio:point(),gain:point(),frequency:point(),Q:point(),playbackRate:point()};
  nodes.push(n);return n
 }
 const ctx={sampleRate:44100,currentTime:2,state:"running",destination:{},createGain:node,createBufferSource:node,createOscillator:node,createBiquadFilter:node,createDynamicsCompressor:node,createBuffer:(c,n)=>{buffers++;return {getChannelData:()=>new Float32Array(n)}}};
 const mixer=createMixer(ctx);
 const options={ambient:true,audio:true,ambientLevel:35,musicLevel:60,effectsLevel:85,music:false};
 for(let zone=0;zone<6;zone++){
  mixer.mix(options,zone);
  const size=sources.length;
  mixer.mix(options,zone);assert.equal(sources.length,size);
  assert.equal(sources.filter(n=>!n.endTime).length,6);
 }
 assert.deepEqual(nodes.slice(0,3).map(n=>n.gain.value),[.85,0,.35]);
 const colors=new Set();
 for(let i=0;i<12;i++){
  pitches.length=0;mixer.effect("skill",i,-1);
  colors.add(JSON.stringify(pitches));
  mixer.effect("ultimate",i,-1);
  for(let j=0;j<i;j++)mixer.effect("fusion",i,j)
 }
 assert.equal(colors.size,12);
 for(const event of "strike guard eat crit hurt coin win loss evolve boss route loot buy equip select error phase heal".split(" "))mixer.effect(event,0,-1);
 const size=sources.length;
 mixer.mix({...options,muted:true},5);mixer.effect("strike",0,-1);
 assert.equal(sources.length,size);
 assert.equal(buffers,1);
 assert.ok(sources.every(n=>n.endTime));
 assert.deepEqual(nodes.slice(0,3).map(n=>n.gain.value),[0,0,0]);
 assert.deepEqual([level(-1,5),level(NaN,7),level(501,5)],[0,7,100])
});
