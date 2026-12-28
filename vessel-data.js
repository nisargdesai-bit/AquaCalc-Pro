(function(root){
"use strict";
const small="https://www.pentair.com/content/dam/extranet/web/nam/structural/spec-sheets/english/41422-structural-frp-spec-sheet.pdf";
const large="https://www.pentair.com/content/dam/extranet/nam/filtration/structural/residential/spec-sheets/english/40846-structural-composite-spec-sheet.pdf";
// Nominal size and published total vessel capacity; NOT internal diameter, straight height or usable media capacity.
const v=[
[6,18,8.7,460,"FRP standard base",small],[7,24,14.4,612,"FRP standard base",small],[7,44,27.6,1128,"FRP standard base",small],
[8,24,17.4,617,"FRP standard base",small],[8,44,34.4,1130,"FRP standard base",small],[9,48,47.3,1227,"FRP standard base",small],
[10,54,63,1379,"FRP standard base",small],[12,48,89,1242,"FRP standard base",small],
[13,54,105,1394,"FRP standard base",small],[14,65,150.3,1669,"FRP standard base",small],[16,65,182.8,1674,"FRP standard base",small],
[18,65,242,1702,"Composite 4-inch top",large],[21,62,318,1702,"Composite 4-inch top",large],[24,65,379,1656,"Composite 4-inch top",large],[24,72,447,1884,"Composite 4-inch top",large],
[30,72,708,2004,"Composite 4-inch top",large],[36,57,776,1727,"Composite 6-inch top flange",large],[36,72,999,2042,"Composite 4-inch top",large],
[42,72,1306,1842,"Composite 6-inch top flange",large],[48,72,1753,2070,"Composite 6-inch top flange",large],[63,67,2271,2070,"Composite 6-inch top/bottom flange",large],[63,86,3274,2512,"Composite 6-inch top/bottom flange",large],[63,144,6057,4013,"Composite 16-inch top manway / 6-inch bottom flange",large]
].map(([d,h,litres,overall,variant,url])=>({id:d+"x"+h,d,h,litres,overall,variant,url}));
if(typeof module!=="undefined"&&module.exports)module.exports=v;else root.VesselData=v;
})(typeof globalThis!=="undefined"?globalThis:this);
