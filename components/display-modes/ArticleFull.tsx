"use client";
import Image from 'next/image';
import { NodeData } from '../../lib/savedTypes';

export default function ArticleFull ({nodeData}: {nodeData: NodeData})
{
  const {title, body, body2, field_image, field_tags} = nodeData;
  return (
    <article className='flex flex-col items-center space-y-4'>
      <h1 className='text-4xl font-bold '>{title} Full Mode</h1>
      <div className='prose max-w-none flex flex-col'>
          {
            (body.isTrue && body2.isTrue) ? (
              <div className='flex flex-col'>
                <div 
                className='text-xl'
                dangerouslySetInnerHTML={{__html: body2.value}} >
                </div>
                <div className='flex gap-4 justify-center items-center'>
                  {field_image.isTrue ? (
                    <Image 
                      src={field_image.src}
                      alt={field_image.alt}
                      width={parseInt(field_image.width)}
                      height={parseInt(field_image.height)}
                      className='w-auto h-auto rounded-md'
                    />
                  ) : null} 
                  <div dangerouslySetInnerHTML={{__html: body.value}} >
                  </div>
                </div>
              </div>
            ) : (
              <div className='flex flex-col justify-center items-center'>
                {field_image.isTrue ? (
                    <Image 
                    className='w-auto h-auto rounded-md mb-4'
                      src={field_image.src}
                      alt={field_image.alt}
                      width={parseInt(field_image.width)}
                      height={parseInt(field_image.height)}
                    />
                  ) : null} 
                  {body.isTrue ? (
                    <div 
                    className='text-lg'
                    dangerouslySetInnerHTML={{__html: body.value}} >
                    </div>
                  ) : null}
                  {body2.isTrue ? (
                    <div 
                    className='text-lg mt-4'
                    dangerouslySetInnerHTML={{__html: body2.value}} >
                    </div>
                  ) : null}
                </div>)
          }
          {field_tags.isTrue ? (
            <div className='bg-sky-200 p-4 rounded-md mt-1'>
              <h3 className='font-semibold mb-2 mt-1 text-2xl'>Tags:</h3>
              <ul className='flex flex-wrap gap-2 list-none'>
                {field_tags.tags.map((tag, index) => (
                  <li key={index} className='bg-sky-400 rounded-md px-4 py-2 text-lg'>{tag}</li>
                ))}
              </ul>
            </div>
          ) : null}
      </div>
    </article>
  
  );
}