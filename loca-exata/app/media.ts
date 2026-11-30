export function assetFor(slug:string){return slug==='betoneiras'?'betoneira':slug.startsWith('gerador-')?(Number(slug.match(/gerador-(\d+)/)?.[1])<=15?'geradores':'geradores-cabinados'):slug}
