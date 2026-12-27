// Reusable position-based rope solver. Discrete contact approximation, not continuous collision detection.
export class RopeSolver {
 constructor(radius, length, count){this.radius=radius;this.rest=length/(count-1);this.count=count;}
 solve(p,iterations=24){const n=p.length,r=this.radius*2.15,rest=this.rest;for(let k=0;k<iterations;k++){
 for(let i=0;i<n-1;i++){const a=p[i],b=p[i+1],d=b.clone().sub(a),l=d.length();if(l<1e-8)continue;d.multiplyScalar((l-rest)/l);if(i===0)b.sub(d);else{a.addScaledVector(d,.5);b.addScaledVector(d,-.5)}}
 // Non-neighbour particle contacts; exclude local tube curvature.
 const skip=Math.ceil(r/rest)+1;for(let i=0;i<n;i++)for(let j=i+skip;j<n;j++){const a=p[i],b=p[j],d=b.clone().sub(a),l=d.length();if(l>=r)continue;if(l<1e-8)d.set(0,0,1);else d.multiplyScalar(1/l);const correction=r-l;if(i===0)b.addScaledVector(d,correction);else{a.addScaledVector(d,-correction*.5);b.addScaledVector(d,correction*.5)}}
 }return p;}
 inspect(p){let min=Infinity,err=0;const skip=Math.ceil(this.radius*2.15/this.rest)+1;for(let i=0;i<p.length;i++){if(i)err=Math.max(err,Math.abs(p[i].distanceTo(p[i-1])-this.rest));for(let j=i+skip;j<p.length;j++)min=Math.min(min,p[i].distanceTo(p[j]));}return {min,err,ok:min>=this.radius*1.95&&err<this.rest*.2};}
}
