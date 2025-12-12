"use client";
import Image from 'next/image';
import { NodeData } from '../../lib/savedTypes';

export default function ArticleTeaser ({nodeData}: {nodeData: NodeData})
{
  const {title, body, body2, field_image, field_tags} = nodeData;

  const teaserLength = 250;
  const teaserBody = body.isTrue && body.value.length > teaserLength
    ? body.value.substring(0, teaserLength) + "....."
    : body.value;

  return (
    <article className='p-4 border border-gray-300 rounded-md shadow-md'>
      <h2 className='text-2xl font-semibold mb-2'>{title} Teaser Mode</h2>

      <div className='prose max-w-none'>
        {field_tags.isTrue ? (
          <div className='mb-2'>
            {field_tags.tags.map((tag, index) => (
              <span 
                key={index} 
                className='inline-block bg-blue-200 text-blue-800 text-xs px-2 py-1 rounded mr-2'
              >
                {tag}
              </span>
            ))}
          </div>
        ) : null}

        <div className='flex gap-4'>
          {field_image.isTrue ? (
            <Image 
              src={field_image.src}
              alt={field_image.alt}
              width={parseInt(field_image.width)}
              height={parseInt(field_image.height)}
              className='w-auto h-auto rounded-md'
            />
          ) : null}
          {body2.isTrue ? (
            <div 
            className='text-lg mt-4'
            dangerouslySetInnerHTML={{__html: body2.value}} >
            </div>
          ) : null}
        </div>

          {body.isTrue ? (
            <div 
            className='text-md mt-4'
            dangerouslySetInnerHTML={{__html: teaserBody}} >
            </div>
          ) : null}

      </div>

    </article>
  )

}