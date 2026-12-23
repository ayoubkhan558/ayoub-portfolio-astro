const ignored = new Set("a an the what where is in i me my ayoub you your can do does how tell about of to and it for are".split(" "));
function words(text) {
  return text.toLowerCase().match(/[a-z0-9+#]+/g)?.filter(w=>!ignored.has(w)) ?? [];
}
export function matches(question, records) {
  const tokens = [...new Set(words(question))];
  return records.map(record=>{
    const title=words(record.question), body=words(record.answer);
    const exact=record.question.toLowerCase()===question.trim().toLowerCase();
    const score=tokens.reduce((n,w)=>n+(title.includes(w)?4:body.includes(w)?1:0),0);
    return {record,score:exact?1000:score};
  }).filter(x=>x.score>0).sort((a,b)=>b.score-a.score).slice(0,5).map(x=>x.record);
}
