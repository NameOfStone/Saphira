export function normalizeDrugSearchText(value) {
 return String(value ?? "").normalize("NFKC").toLocaleLowerCase("fa")
  .replace(/[يى]/g,"ی").replace(/ك/g,"ک").replace(/[\u064B-\u065F\u0670\u0640]/g,"")
  .replace(/[۰-۹]/g,d=>String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)))
  .replace(/[٠-٩]/g,d=>String("٠١٢٣٤٥٦٧٨٩".indexOf(d)))
  .replace(/[\u200c\s]+/g," ").trim();
}
export function filterDrugs(drugs,query,getLabel=drug=>drug.name) {
 const q=normalizeDrugSearchText(query); if(!q)return [...drugs];
 const terms=q.split(" ").filter(Boolean);
 return drugs.filter(drug=>{
  const text=normalizeDrugSearchText(\`\${drug.name??""} \${getLabel(drug)} \${drug.id??""}\`);
  return terms.every(term=>text.includes(term));
 });
}
/** Search filters a native select; clearing the query restores every drug. */
export function createDrugSearch({input,select,status,getLabel}) {
 let allDrugs=[];
 function render(){
  const selected=select.value, visible=filterDrugs(allDrugs,input.value,getLabel);
  const placeholder=document.createElement("option");
  placeholder.value=""; placeholder.textContent="-- لطفاً یک دارو انتخاب کنید --";
  const options=visible.map(drug=>{const option=document.createElement("option");option.value=drug.id;option.textContent=getLabel(drug);return option;});
  select.replaceChildren(placeholder,...options);
  if(visible.some(drug=>drug.id===selected))select.value=selected;
  status.textContent=visible.length?\`\${visible.length} دارو از \${allDrugs.length} دارو در فهرست موجود است.\`:"دارویی با این عبارت پیدا نشد؛ عبارت دیگری وارد کنید یا جست‌وجو را پاک کنید.";
 }
 input.addEventListener("input",render);
 return {setItems(items){allDrugs=Array.isArray(items)?[...items]:[];input.value="";render();},clear(){input.value="";render();},getItems(){return [...allDrugs];}};
}
