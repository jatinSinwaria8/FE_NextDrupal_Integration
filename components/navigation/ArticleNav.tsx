import { getMenu } from "next-drupal";
import type { DrupalMenuItem } from "next-drupal";
import { Link } from "@/components/navigation/Link"


export default async function ArticleNav(){
  const {tree} = await getMenu("all-articles",{deserialize: true});
  
  return(
    <nav>
      <ul className="flex space-x-4">
        {tree.map((item: DrupalMenuItem) => (
          <li key={item.id}>
            <Link href={item.url} className="text-lg font-medium no-underline underline-offset-4 hover:underline">
              {item.title}
            </Link>
              {item.items && item.items.length > 0 && (
                <ul className="mt-2 ml-4 space-y-1">
                  {item.items.map((child: DrupalMenuItem) => (
                    <li key={child.id}>
                      <Link href={child.url} className="text-base font-normal no-underline underline-offset-4 hover:underline">
                        {child.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
          </li>
        ))}
      </ul>
    </nav>
  );
  
}