# Une sauvegarde chiffrée facultative sur votre propre compte GitHub

La progression des enfants vit dans le navigateur : une nouvelle tablette ou un cache vidé obligeait à tout recommencer, sauf si vous aviez exporté un fichier. L'espace parent propose maintenant une page Sauvegarde qui garde une copie chiffrée dans votre propre compte GitHub.

**Comment ça marche.** Vous collez un jeton GitHub qui n'a que la permission gist et vous choisissez une phrase secrète. La page chiffre les profils et résultats de chaque enfant dans le navigateur, puis dépose le texte chiffré dans un gist privé. Sur un nouvel appareil, vous collez un jeton, saisissez la phrase secrète et restaurez.

**Ce qui est protégé.** Les surnoms et les résultats sont illisibles sans la phrase secrète. Nous ne recevons jamais la sauvegarde, le jeton ni la phrase secrète, et la page n'affiche ni publicité ni mesure d'audience.

**Ce qui ne l'est pas.** Si vous perdez la phrase secrète, personne ne peut récupérer la sauvegarde, nous non plus. GitHub conserve les anciennes révisions d'un gist, chacune restant chiffrée avec la phrase secrète de l'époque. GitHub peut toujours voir que le gist existe et quand il a changé.

C'est facultatif et inactif tant que vous ne l'utilisez pas. Un guide d'aide explique pas à pas la création du jeton, et la politique de confidentialité est mise à jour.
