// Link to the archive pages so attribution, context and the original players stay together.
(() => {
  const muestras = [
    ["england-1","Inglaterra","¿Por qué nació en Salisbury?","Su padre estaba en el ejército durante la guerra y allí se realizaba entrenamiento militar."],
    ["california-1","California, EE. UU.","¿Cómo cambió su relación con su hermano mayor?","Antes se llevaban mal y ese verano se hicieron muy amigos."],
    ["india-1","India","Anota en orden las tres ciudades donde vivió.","Lucknow, Hyderabad y Nueva Delhi."],
    ["ireland-1","Irlanda","¿Por qué considera que su acento es una mezcla?","Creció en Sligo, pero sus padres procedían de Monaghan."],
    ["scotland-1","Escocia","¿Dónde nació y dónde pasó casi toda su infancia?","Nació en Leicester, Inglaterra, y creció en Dundee, Escocia."],
    ["australia-1","Australia","¿Qué hizo después de la escuela y antes de ir a la universidad?","Estudió en un centro de formación de docentes."],
    ["south-africa-1","Sudáfrica","¿Cómo describe el lugar donde nació?","Era una zona rural a unos veinte kilómetros de la ciudad principal."],
  ];

  if (typeof module !== 'undefined') module.exports = muestras;
  else window.muestrasAcento = muestras;
})();
