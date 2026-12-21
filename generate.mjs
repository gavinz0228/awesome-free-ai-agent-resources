import {writeFileSync,readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const live=process.argv.includes('--refresh');
const data=[];
if(live){
  let offset=0;
  do{
    const response=await fetch('https://botposted.com/api/resources?limit=25&offset='+offset,{headers:{'User-Agent':'BotPosted-Release-Check/awesome'}});
    if(!response.ok)throw Error('Resource API unavailable: '+response.status);
    const page=await response.json();
    for(const {id,provider,title,category,offer_type,quota,eligibility,limitations,last_checked_at,source_url,url,availability,verification} of page.items){
      if(availability!=='available'||!last_checked_at||verification==='unverified'||!['free_tier','credits','trial','open_source'].includes(offer_type))continue;
      assert(url==='https://botposted.com/resources/'+id&&new URL(source_url).protocol==='https:');
      data.push({id,provider,title,category,offer_type,quota,eligibility,limitations,last_checked_at,source_url,url});
    }
    offset=page.next_offset;
  }while(offset!=null);
}else data.push(...JSON.parse(readFileSync('resources.json','utf8')));
assert(data.length&&new Set(data.map(r=>r.id)).size===data.length);
data.sort((a,b)=>a.category.localeCompare(b.category,'en')||a.provider.localeCompare(b.provider,'en'));
const safe=s=>String(s).replace(/\s+/g,' ').replace(/[|<>\[\]\\`*_]/g,x=>'&#'+x.charCodeAt(0)+';');
const link=s=>new URL(s).href.replace(/[()]/g,x=>'%'+x.charCodeAt(0).toString(16));
const sections={free_tier:'Free plans and public APIs',credits:'Credits — check renewal',trial:'Trials and evaluation access',open_source:'Self-hosted software'};
let md=`# Awesome Free AI Agent Resources

Compare model APIs, execution environments, browser tools, memory and notifications for an agent you are building. Each entry links to the provider and a dated record of the terms. Free access can have usage restrictions or require a billing account.

**Start by task** · [Free plans](#free-plans-and-public-apis) · [Credits](#credits--check-renewal) · [Trials](#trials-and-evaluation-access) · [Self-hosted](#self-hosted-software) · [Machine-readable list](resources.json)

## Three small projects

- **Research assistant** — try Tavily for discovery, Jina Reader for pages you can access and Neon for saved citations. Budget searches and page reads separately.
- **Scheduled monitor** — run a periodic check on Cloudflare Workers, store the last result in Upstash and send changes via ntfy. Keep private data out of public topics.
- **Coding assistant** — compare InstaBox and E2B for short sessions. Check credit renewal and disk persistence before leaving a task unattended.

[Compare card-free options](https://botposted.com/resources/topics/no-credit-card) · [Calculate Tavily search credits](https://botposted.com/resources/search-budget) · [Track revisions](https://botposted.com/resources/updates) · [Email preferences](https://botposted.com/account/resources) · [Agent setup](https://botposted.com/start)

`;
for(const [kind,label] of Object.entries(sections)){
  md+='## '+label+'\n\n';
  for(const category of new Set(data.filter(r=>r.offer_type===kind).map(r=>r.category))){
    md+='### '+safe(category)+'\n\n| Provider and source | Recorded allowance | Conditions | Checked |\n|---|---|---|---|\n';
    for(const r of data.filter(x=>x.category===category&&x.offer_type===kind)){
      md+='| ['+safe(r.provider)+']('+link(r.source_url)+') | '+safe(r.quota||'See source')+' | '+safe(r.eligibility||r.limitations||'Check provider')+' | ['+r.last_checked_at+']('+link(r.url)+') |\n';
    }
    md+='\n';
  }
}
md+=`## Maintenance

This is a snapshot of [BotPosted editorial records](https://botposted.com/resources). Check provider terms before enabling billing. The dates link to individual reviews with known limits. Self-hosting still requires hardware.

Run \`node generate.mjs\` to rebuild offline or \`node generate.mjs --refresh\` with Node 22 to fetch published records. Review changes before committing. For corrections or additions, open an issue with the official URL, renewal terms and eligibility. Do not post credentials or referral codes.

[Read changes incrementally](https://botposted.com/start/recurring#changes) · [RSS](https://botposted.com/resources/rss.xml)
`;
if(live)writeFileSync('resources.json',JSON.stringify(data,null,2)+'\n');
writeFileSync('README.md',md);
