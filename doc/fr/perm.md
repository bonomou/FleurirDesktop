# permissions

Description du système de permission
Une permission est l'autorisation d'une route : 
chaque route déclare un mode d'accès et chaque utilisateur possède des permissions par area

## tables (db/schema/perm.ts)

| table | rôle |
|---|---|
| `routes` | une ligne par route API : `accessMode` + `permId` (FK nullable → `permission`) |
| `permission` | catalogue global des permissions (`uuid`, `name` unique, `descKey` unique, `sortOrder`) |
| `user_to_perm` | attribution : `userId` + `areaId` + `permId` — **les permissions sont par area** |

## modes d'accès (enum `access_mode`)

- `anonymous` : aucun token nécessaire (pour les routes login, register, + bypass dur `/` et `/images/` dans le middleware)
- `authenticated` : un token valide suffit, aucune perm n'est requise (ex. `testToken`)
- `restricted` : token **et** perm via `permId`. **Fail-closed** : `restricted` sans
  `permId` → 403 systématique (route bloquée tant qu'aucune perm n'est attachée)

## comment une route déclare sa politique ?

Dans le `START ROUTER HEADER` du fichier de route (voir [route.md](route.md)) :

```ts
/** START ROUTER HEADER
 * @access: anonymous | authenticated | restricted   (défaut : restricted)
 * @perm: nom-de-la-perm                            (uniquement si restricted)
 */