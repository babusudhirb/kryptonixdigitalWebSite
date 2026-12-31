# Image sources

Photographs on this site that were not supplied by Kryptonix. Add an entry here
whenever another one is brought in.

Both come from Shopify's free stock library (formerly Burst) and are used in one
place: the pair above the service cards in the home page's **Our services**
section (`src/components/sections/Services.tsx`, data in `servicePhotos` in
`src/content/site.ts`).

| | Salon | Gym |
|---|---|---|
| Local file | `public/assets/services/salon-professional.webp` | `public/assets/services/gym-professional.webp` |
| Source page | <https://www.shopify.com/stock-photos/photos/male-stylist-cutting-hair-at-salon> | <https://www.shopify.com/stock-photos/photos/smiling-workout> |
| Original file | <https://burst.shopifycdn.com/photos/male-stylist-cutting-hair-at-salon.jpg> (5143 × 3429) | <https://burst.shopifycdn.com/photos/smiling-workout.jpg> (7952 × 5304) |
| Photographer, as credited there | Shopify Partners | Shopify Photos |
| Licence | [Shopify "Some Rights Reserved"](https://www.shopify.com/stock-photos/licenses/shopify-some-rights-reserved) | [Shopify "Some Rights Reserved"](https://www.shopify.com/stock-photos/licenses/shopify-some-rights-reserved) |
| Downloaded | 31 December 2026 | 31 December 2026 |
| Attribution required | No, but encouraged | No, but encouraged |

The source pages credit an account, not a named person.

## What the licence allows

Read on 31 December 2026. Check the page again before using the photos
somewhere new.

- Free to use and adapt, commercially or not.
- They may not be resold as image files, passed off as somebody else's work, or
  used to build a competing photo service.

**It says nothing about model releases.** Ordinary illustrative use on the
website is what these libraries are for. Before putting either face on something
that reads as an endorsement, such as an advert, a testimonial or a customer
story, use a photo with a signed release instead.

**The people shown are not Kryptonix customers.** Captions, alt text and nearby
copy must not suggest that they are. Today the captions are only "For salons"
and "For gyms".

## What was changed

Cropped, lightly colour-matched to each other, and saved as 1600 × 966 WebP.
Nothing was retouched, generated or added.

| | Salon | Gym |
|---|---|---|
| Crop, in original pixels | (0, 509) to (4089, 2978) | (1018, 541) to (7952, 4727) |
| Left out by the crop | a brand name printed on the cape | part of the trainer's face at the edge |
| Tone | very slightly darker and warmer | brighter and slightly warmer |

## Replacing a photo

1. Export at 1600 × 966. For another size, change `SERVICE_PHOTO_SIZE` in
   `src/content/site.ts` to match both files.
2. Save it under a **new file name** and update `src`. Next.js caches optimised
   copies by name, so reusing the old name can keep showing the old picture.
3. Update `alt`, and set `focus` so the subject stays in frame on a phone, where
   the picture is 16:10.
4. Update the table above.

Photographs of an Indian salon and gym, ideally real Kryptonix customers who
have agreed to it, would suit this section better than either of these.
