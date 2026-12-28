// Manufacturer catalogue benchmarks: US gallons/day. Test conditions vary between products.
(function(root){
const tb="https://www.water.toray/products/ro/pdf/TorayRO_TM700D.pdf",ts="https://www.water.toray/products/ro/pdf/TorayRO_TM800V.pdf",db="https://www.dupont.com/water/technologies/bwro-solutions.html",ds="https://www.dupont.com/content/dam/water/amer/us/en/water/public/documents/en/RO-FilmTec-SW30HRLE-400-PDS-45-D00967-en.pdf",va="https://www.lenntech.com/Data-sheets/Veolia-AG-HR-Series-EN-L.pdf",vk="https://www.lenntech.com/Data-sheets/Veolia-AKLE-Series-EN-L.pdf";
const raw=[
["Toray","TM710D","4040","BWRO",8,2600,"2,000 mg/L NaCl · 225 psi · 25°C · 15% recovery · pH 7",tb],
["Toray","TM720D-400","8040","BWRO",37,11000,"2,000 mg/L NaCl · 225 psi · 25°C · 15% recovery · pH 7",tb],
["Toray","TM720D-440","8040","BWRO",41,12100,"2,000 mg/L NaCl · 225 psi · 25°C · 15% recovery · pH 7",tb],
["Toray","TM810V","4040","SWRO",8,1900,"32,000 mg/L NaCl · 800 psi · 25°C · 8% recovery · pH 7",ts],
["Toray","TM820V-400","8040","SWRO",37,9000,"32,000 mg/L NaCl · 800 psi · 25°C · 8% recovery · pH 7",ts],
["Toray","TM820V-440","8040","SWRO",41,9900,"32,000 mg/L NaCl · 800 psi · 25°C · 8% recovery · pH 7",ts],
["Hydranautics","ESPA2-LD-4040","4040","BWRO",7.43,2000,"1,500 ppm NaCl · 150 psi · 25°C · 15% recovery · pH 6.5–7","https://membranes.com/wp-content/uploads/Documents/Element-Specification-Sheets/RO/ESPA/ESPA2-LD-4040.pdf"],
["Hydranautics","ESPA2-LD","8040","BWRO",37.2,10000,"1,500 ppm NaCl · 150 psi · 25°C · 15% recovery · pH 6.5–7.0","https://membranes.com/wp-content/uploads/Documents/Element-Specification-Sheets/RO/ESPA/ESPA2-LD.pdf"],
["Hydranautics","CPA5-LD","8040","BWRO",37.2,11000,"1,500 ppm NaCl · 225 psi · 25°C · 15% recovery · pH 6.5–7.0","https://membranes.com/wp-content/uploads/Documents/Element-Specification-Sheets/RO/CPA/CPA5-LD.pdf"],
["Hydranautics","SWC5-LD","8040","SWRO",37.2,9000,"32,000 ppm NaCl · 800 psi · 25°C · 10% recovery · pH 6.5–7","https://membranes.com/wp-content/uploads/Documents/Element-Specification-Sheets/RO/SWC/SWC5-LD.pdf"],
["DuPont FilmTec","BW30 PRO-4040","4040","BWRO",7.9,2600,"2,000 ppm NaCl · 225 psi · 25°C · 15% recovery · pH 8","https://www.dupont.com/content/dam/water/amer/us/en/water/public/documents/en/RO-FilmTec-BW30-PRO-4040-and-BW30-PRO-2540-PDS-45-D03970-en.pdf"],
["DuPont FilmTec","BW30 PRO-400","8040","BWRO",37,11000,"2,000 ppm NaCl · 225 psi · 25°C · 15% recovery · pH 8",db],
["DuPont FilmTec","BW30XHR PRO-400/34","8040","BWRO",37,11500,"2,000 ppm NaCl · 225 psi · 25°C · 15% recovery · pH 8",db],
["DuPont FilmTec","SW30HRLE-400","8040","SWRO",37,7500,"32,000 ppm NaCl · 5 ppm boron · 800 psi · 25°C · 8% recovery · pH 8",ds],
["LG Water Solutions","BW 4040 UES","4040","BWRO",7.9,2700,"500 ppm NaCl · 100 psi · 25°C · 15% recovery · pH 7","https://www.lgwatersolutions.com/products/reverse-osmosis/bwro/lg-bw-4040-ues/"],
["LG Water Solutions","BW 4040 ES","4040","BWRO",7.9,2500,"2,000 ppm NaCl · 150 psi · 25°C · 15% recovery · pH 7","https://www.lgwatersolutions.com/products/reverse-osmosis/bwro/lg-bw-4040-es/"],
["LG Water Solutions","BW 400 R","8040","BWRO",37,10500,"2,000 ppm NaCl · 225 psi · 25°C · 15% recovery · pH 7","https://www.lgwatersolutions.com/products/reverse-osmosis/bwro/lg-bw-400-r/"],
["LG Water Solutions","BW 400 R G2","8040","BWRO",37,11500,"2,000 ppm NaCl · 225 psi · 25°C · 15% recovery · pH 7","https://www.lgwatersolutions.com/products/reverse-osmosis/bwro/lg-bw-400-r-g2/"],
["LG Water Solutions","SW 400 R","8040","SWRO",37,9000,"32,000 ppm NaCl · 5 ppm boron · 800 psi · 25°C · 8% recovery · pH 8","https://www.lgwatersolutions.com/products/reverse-osmosis/swro/lg-sw-400-r/"],
["Veolia","AG-90","4040","BWRO",8.4,2400,"2,000 ppm NaCl · 225 psi · 25°C · 15% recovery · pH 7",va],
["Veolia","AG-400","8040","BWRO",37.2,11000,"2,000 ppm NaCl · 225 psi · 25°C · 15% recovery · pH 7",va],
["Veolia","AK-400 LE, 34","8040","BWRO",37.2,12100,"500 ppm NaCl · 115 psi · 25°C · 15% recovery · pH 7",vk],
["Veolia","AK-90 LE","4040","BWRO",8.4,2600,"500 ppm NaCl · 115 psi · 25°C · 15% recovery · pH 7",vk]
];
const data=raw.map(([brand,model,size,type,area,gpd,condition,url])=>({id:brand+" | "+model,brand,model,size,type,area,gpd,condition,url}));
if(typeof module!=="undefined"&&module.exports)module.exports=data;else root.MembraneData=data;
})(typeof globalThis!=="undefined"?globalThis:this);
