export type Counts = {total:number; attended:number};
export const validCount=(n:number)=>Number.isSafeInteger(n)&&n>=0&&n<=1000000;
export const validTarget=(n:number)=>Number.isFinite(n)&&n>=0.01&&n<=100&&Math.abs(n*100-Math.round(n*100))<1e-7;
export function calculate({total,attended}:Counts,target:number){
 if(!Number.isSafeInteger(total)||!Number.isSafeInteger(attended)||total<0||attended<0||attended>total||!validTarget(target)) throw new RangeError('Invalid attendance or target');
 const t=BigInt(Math.round(target*100)), a=BigInt(attended), n=BigInt(total), scale=10000n;
 const gap=t*n-scale*a;
 const percentage=total?attended/total*100:null;
 const eligible=total>0&&gap<=0n;
 const needed=total===0?1:gap<=0n?0:t===scale?null:Number((gap+scale-t-1n)/(scale-t));
 const safe=eligible?Number((-gap)/t):0;
 const status=total===0?'neutral':eligible?'green':scale*a>=(t-500n)*n?'amber':'red';
 return {percentage,eligible,needed,safe,missed:total-attended,status};
}
export function sum(items:Counts[]):Counts{return items.reduce((a,b)=>({total:a.total+b.total,attended:a.attended+b.attended}),{total:0,attended:0});}
export function simulate(c:Counts,attend:number,miss:number,target:number){if(!validCount(attend)||!validCount(miss))throw new RangeError('Invalid future classes');return calculate({total:c.total+attend+miss,attended:c.attended+attend},target);}
