export function normalizeDrugSearchText(value) {
 return String(value ?? "").normalize("NFKC").toLocaleLowerCase("fa")
  .replace(/[يى]/g,"ی").replace(/ك/g,"ک").replace(/[\u064B-\u065F\u0670\u0640]/g,"")
  .replace(/[۰-۹]/g,d=>String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)))
  .replace(/[٠-٩]/g,d=>String("٠١٢٣٤٥٦٧٨٩".indexOf(d)))
  .replace(/[\u200c\s]+/g," ").trim();
}
export function filterDrugs(drugs,query,getLabel=drug=>drug.name) {
 const q=normalizeDrugSearchText(query);if(!q)return [...drugs];
 const terms=q.split(" ").filter(Boolean);
 return drugs.filter(drug=>{
  const text=normalizeDrugSearchText(`${drug.name??""} ${getLabel(drug)} ${drug.id??""}`);
  return terms.every(term=>text.includes(term));
 });
}
/** Filters a native select; a blank query always restores the complete category list. */
export function createDrugSearch({input,select,status,getLabel}) {
 let allDrugs=[];
 function render(){
  const previousValue=select.value,visible=filterDrugs(allDrugs,input.value,getLabel);
  const placeholder=document.createElement("option");
  placeholder.value="";placeholder.textContent="-- لطفاً یک دارو انتخاب کنید --";
  const options=visible.map(drug=>{
   const option=document.createElement("option");
   option.value=drug.id;option.textContent=getLabel(drug);return option;
  });
  const selectionStillVisible=visible.some(drug=>drug.id===previousValue);
  select.replaceChildren(placeholder,...options);
  if(selectionStillVisible)select.value=previousValue;
  status.textContent=visible.length
   ? `${visible.length} دارو از ${allDrugs.length} دارو در فهرست موجود است.`
   : "دارویی با این عبارت پیدا نشد؛ عبارت دیگری وارد کنید یا جست‌وجو را پاک کنید.";
  if(previousValue&&!selectionStillVisible)select.dispatchEvent(new Event("change",{bubbles:true}));
 }
 input.addEventListener("input",render);
 return {
  setItems(items){allDrugs=Array.isArray(items)?[...items]:[];input.value="";select.value="";render();},
  clear(){input.value="";render();},
  getItems(){return [...allDrugs];}
 };
}
