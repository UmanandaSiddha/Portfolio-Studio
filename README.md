# sanity-studio

Sanity Studio for the portfolio CMS. Two document types:

- **`blogPost`** — long-form essays. Fields: title, slug, kicker, publishedAt, readTime, tags, toc, coverImage, body (portable text with code blocks + images).
- **`diaryEntry`** — short personal journal entries. Fields: title, slug, publishedAt, mood, weather, location, wins[], breaks[], playing, body.

## Setup

1. Create a Sanity project at https://sanity.io/manage (or `npx sanity@latest init` interactively).
2. Copy the project ID into `.env.local`:

   ```bash
   cp .env.example .env.local
   # then fill in SANITY_STUDIO_PROJECT_ID
   ```

3. Install + run the Studio:

   ```bash
   npm install
   npm run dev      # http://localhost:3333
   ```

4. Configure a **GROQ webhook** in the Sanity manage UI:

   - URL: `https://<your-backend>/webhooks/sanity`
   - Trigger: Create / Update / Delete
   - Filter: `_type in ["blogPost", "diaryEntry"]`
   - Secret: a long random string; set as `SANITY_WEBHOOK_SECRET` on the backend.
   - Projection:
     ```groq
     {
       "_id": _id,
       "_type": _type,
       "_rev": _rev,
       "operation": delta::operation(),
       "slug": slug.current,
       "title": title,
       "kicker": kicker,
       "publishedAt": publishedAt,
       "readTime": readTime,
       "tags": tags,
       "coverImageUrl": coverImage.asset->url
     }
     ```

## Why two types?

Editor UX. Blog and diary share no overlapping fields beyond title+body, so collapsing them into one type with a `kind` discriminator would clutter the Studio with always-hidden inputs. The backend normalizes both into a single `posts` table via a `kind` enum (`blog | diary`) for engagement (likes, comments, views).
