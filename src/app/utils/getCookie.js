export default function getCookie(name)
{
  const cdecoded = decodeURIComponent(document.cookie);
  const carray = cdecoded.split("; ");
  let resu = null;
  carray.forEach(element=>
    {
      if(element.indexOf(name) == 0)
      {
        resu = element.substring(name.length +1);
      }
    })
    return resu;
}