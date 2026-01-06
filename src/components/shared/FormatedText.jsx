export default function FormatedText({text}) {
  if(!text) return null;
  return (
    <>
      {text.split(/\r\n|\n/ig).map((line, idx) => {
        line = line.trim();
        if(!line) return null;
        
        // heading 
        if(line.startsWith("#") && line.endsWith("#") && !line.startsWith("##")) {
        const content = line.replace(/^#|#$/g, "").trim();
          return <h1 key={idx} className='text-xl md:text-3xl font-bold text-zinc-700 mt-3 mb-2'>{content}</h1>
        }
        // subheading 
        if(line.startsWith("##") && line.endsWith("##")) {
          const content = line.replace(/^##|##$/g, "").trim();
          return <h2 key={idx} className='text-lg md:text-xl font-semibold text-zinc-600 mt-3 mb-2'>{content}</h2>
        }
        // bullet point for list item
        if(line.startsWith("-")) {
          return <li key={idx} className='ml-6 list-disc'>{line.slice(1).trim()}</li>
        }
        
        // normal paragraph
        return <p key={idx} className='my-2 text-justify leading-relax indent-5'>{line}</p>
      })}
    </>)
}

