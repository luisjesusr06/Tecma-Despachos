/* Excel local: SheetJS se carga solo al exportar, sin intervenir en escaneo ni PDF. */
'use strict';
window.TecmaExcel=(()=>{
 const MIME='application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
 const HEADERS=['Numero','OP','Obra','Orden','Tipo','Detalle','Cantidad','Fecha despacho'];
 const NS='http://schemas.openxmlformats.org/spreadsheetml/2006/main';
 let loading;
 function library(){
  if(window.XLSX)return Promise.resolve(window.XLSX);
  if(!loading)loading=new Promise((resolve,reject)=>{
   const script=document.createElement('script');let timer;
   const fail=()=>{clearTimeout(timer);script.remove();loading=null;reject(new Error('No se pudo abrir la herramienta de Excel. Comprueba que la actualización esté lista para usar sin conexión y vuelve a intentar.'));};
   script.src=new URL('./lib/xlsx.full.min.js',document.baseURI).href;
   script.onload=()=>{clearTimeout(timer);if(window.XLSX)resolve(window.XLSX);else fail();};script.onerror=fail;
   timer=setTimeout(fail,30000);document.head.append(script);
  });
  return loading;
 }
 // Solo se limpian las celdas de la exportación; los datos originales no se escriben.
 const text=value=>String(value??'').replace(/[\t ]*[\r\n\u2028\u2029]+[\t ]*/g,' ');
 function presentation(XLSX,bytes){
  // CE escribe el libro. Su ZIP integrado permite guardar también estos dos
  // detalles OOXML que CE no conserva mediante estilos o !freeze de la hoja.
  const zip=XLSX.CFB.read(new Uint8Array(bytes),{type:'array'}),parser=new DOMParser(),serializer=new XMLSerializer();
  const read=path=>{const entry=XLSX.CFB.find(zip,'/'+path);if(!entry)throw new Error('No se pudo preparar el formato del Excel.');const doc=parser.parseFromString(new TextDecoder().decode(entry.content),'application/xml');if(doc.getElementsByTagName('parsererror').length)throw new Error('No se pudo preparar el formato del Excel.');return doc;};
  const write=(path,doc)=>XLSX.CFB.utils.cfb_add(zip,'/'+path,new TextEncoder().encode(serializer.serializeToString(doc)));
  const styles=read('xl/styles.xml'),fonts=styles.getElementsByTagNameNS(NS,'fonts')[0],formats=styles.getElementsByTagNameNS(NS,'cellXfs')[0];
  const fontId=fonts.children.length,formatId=formats.children.length,font=fonts.firstElementChild.cloneNode(true),format=formats.firstElementChild.cloneNode(true);
  font.appendChild(styles.createElementNS(NS,'b'));fonts.appendChild(font);fonts.setAttribute('count',fonts.children.length);
  format.setAttribute('fontId',fontId);format.setAttribute('applyFont','1');formats.appendChild(format);formats.setAttribute('count',formats.children.length);write('xl/styles.xml',styles);
  const sheet=read('xl/worksheets/sheet1.xml');
  for(const cell of sheet.getElementsByTagNameNS(NS,'row')[0].children)cell.setAttribute('s',formatId);
  const view=sheet.getElementsByTagNameNS(NS,'sheetView')[0],pane=sheet.createElementNS(NS,'pane'),selection=sheet.createElementNS(NS,'selection');
  for(const [key,value] of Object.entries({ySplit:'1',topLeftCell:'A2',activePane:'bottomLeft',state:'frozen'}))pane.setAttribute(key,value);
  for(const old of [...view.children])if(['pane','selection'].includes(old.localName))old.remove();
  selection.setAttribute('pane','bottomLeft');selection.setAttribute('activeCell','A2');selection.setAttribute('sqref','A2');view.prepend(pane);view.appendChild(selection);write('xl/worksheets/sheet1.xml',sheet);
  return XLSX.CFB.write(zip,{type:'array',fileType:'zip',compression:true});
 }
 async function file(rows,name){
  const XLSX=await library(),data=[HEADERS,...rows.map(row=>row.map((value,column)=>column===6?Number(value):text(value)))];
  const sheet=XLSX.utils.aoa_to_sheet(data);
  for(let r=1;r<data.length;r++){const cell=sheet[XLSX.utils.encode_cell({r,c:0})];cell.t='s';cell.v=text(rows[r-1][0]);cell.z='@';}
  sheet['!cols']=[16,14,32,20,20,76,12,20].map(wch=>({wch}));
  const book=XLSX.utils.book_new();XLSX.utils.book_append_sheet(book,sheet,'Despachos');
  const bytes=XLSX.write(book,{bookType:'xlsx',type:'array',cellStyles:true,compression:true});
  return {blob:new Blob([presentation(XLSX,bytes)],{type:MIME}),name,count:rows.length};
 }
 return {file};
})();
