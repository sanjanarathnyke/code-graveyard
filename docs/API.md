# Routes and API

## Pages
| URL | Shows |
|---|---|
| `/` | Search form |
| `/@john` | John's graveyard |
| `/@john/public/prj` | One public repo |

## Query params on /@john
| Param | Values | Default |
|---|---|---|
| `section` | `graveyard`, `stats` | `graveyard` |
| `sort` | `oldest`, `newest`, `stars` (by last push, or star count) | `newest` |
| `lang` | language name | all |

Unknown values fall back to the default.

## Pasted input
| Input | Goes to |
|---|---|
| `john` or `@john` | `/@john` |
| `https://github.com/john` | `/@john` |
| `https://github.com/john/prj(.git)` | `/@john/public/prj` |

Reject other domains and invalid names.

## JSON endpoints
- `GET /api/users/{username}` -> `{ user, buried[], stats }` (accepts `sort`, `lang`)
- `GET /api/users/{username}/repos/{repo}` -> `{ repo, status: "dead" | "alive" | "fork" }`
- Errors: `{ error }` with 400, 404, 429 or 502

## GitHub endpoints used
- `GET /users/{username}`
- `GET /users/{username}/repos?type=owner&per_page=100&page=N` (max 3 pages)
- `GET /repos/{owner}/{repo}`

## Limits
- Send `Authorization: Bearer GITHUB_TOKEN` (5,000 requests/hour)
- Cache responses for 1 hour (`next: { revalidate: 3600 }`)
- Treat 403/429 with no remaining quota as rate limited