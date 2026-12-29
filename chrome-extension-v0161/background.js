async function focusOrOpenApp(){
  const appUrl=chrome.runtime.getURL("app.html");
  const tabs=await chrome.tabs.query({});
  const hit=tabs.find(t=>t.url===appUrl);
  if(hit){await chrome.tabs.update(hit.id,{active:true});if(hit.windowId)await chrome.windows.update(hit.windowId,{focused:true});}
  else await chrome.tabs.create({url:appUrl});
}
chrome.action.onClicked.addListener(()=>focusOrOpenApp());
