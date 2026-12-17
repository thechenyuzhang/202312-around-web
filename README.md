# Around Web · Search a photo and video feed

Around Web is a React client for a media feed. A user can register, sign in and browse the same search results as an image gallery or a list of videos. The interesting part is keeping the search, the gallery and the server’s post identifiers in sync.

## Follow a search

Try the term `C++ & tea #1`. With **Keyword** selected, the server should receive one `keywords` value containing the full phrase. The plus signs belong to the query, the ampersand is part of the phrase and the hash is not a URL fragment. **User** sends a single `user` parameter instead. **All** clears the filter.

[SearchBar](src/components/SearchBar.js) selects the mode. The [request helpers](src/posts.js) encode the filter and preserve each image’s `postId`. [Home](src/components/Home.js) cancels a previous search when the filter changes. A successful deletion updates the source list so switching tabs cannot restore the removed card. Images without an identifier have deletion disabled.

## Run with a development backend

This repository contains the client only. Configure a compatible local API before signing in. The example uses a shell environment variable, with no trailing slash on the URL.

```sh
npm ci
REACT_APP_API_URL=http://localhost:8080 npm start
```

| Endpoint | Client expectation |
| --- | --- |
| `POST /signup`, `POST /signin` | A username and password. A successful sign-in returns the session token in the response body. |
| `GET /search` | An array of posts with `type`, `url`, `message`, `user` and a `postId` for deletion. |
| `DELETE /post/{postId}` | An authenticated successful response removes that post from the current view. |

## Checks and limits

Run `npm test -- --watchAll=false` for the [request and mapping tests](src/App.test.js). They need no live API. Test deletion only with disposable data on your own backend.

The original remote URL remains the fallback in [constants.js](src/constants.js). Its availability is unverified. The prototype stores a token in browser local storage. Use test accounts only. The unfinished upload form is outside the active gallery flow.
