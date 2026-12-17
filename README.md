# Around Web · Keeping a media feed in sync

Search for `tea` and immediately search for `C++ & tea #1`. If the first request finishes last, which photos should you see?

In this React client, **Images** and **Videos** are two views of one result set. Here is a manual check to try with a development server that can delay its response.

| Action | Expected behavior | Where to look |
| --- | --- | --- |
| Start a slow search for `tea` | A request starts for that filter. | [SearchBar](src/components/SearchBar.js) |
| Submit `C++ & tea #1` in **Keyword** mode | The new request carries one complete value, including the literal `+`, `&` and `#`. | [Query encoding](src/posts.js) |
| Let the old response arrive and switch tabs | Both tabs still show matches for the second search. | [Request cancellation in Home](src/components/Home.js) |

The trick is to cancel the earlier request **and** check its signal before updating state. The same shared list keeps deletion consistent across tabs. A successful delete removes the post by `postId`. Images with no ID have the delete action disabled.

**User** sends a single `user` value. **All** removes the filter.

<details>
<summary>Connect a development backend and run the request tests</summary>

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

</details>
