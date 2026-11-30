"use strict";

(() => {
  const STORAGE_KEY = 'domestic-inventory-language';
  const attributeSources = new WeakMap();
  const es = Object.freeze({
    'Inventaire domestique': 'Inventario doméstico',
    'Inventaire': 'Inventario',
    'domestique': 'doméstico',
    'Votre inventaire domestique, toujours à portée de main.': 'Tu inventario doméstico, siempre a mano.',
    'Inventaire domestique, accueil': 'Inventario doméstico, inicio',
    'Votre maison, bien documentée': 'Tu hogar, bien organizado',
    'Langue': 'Idioma',
    'Español (España)': 'Español (España)',
    'Connexion privée': 'Acceso privado',
    'Connectez-vous avec un compte autorisé pour accéder à l’inventaire partagé.': 'Inicia sesión con una cuenta autorizada para acceder al inventario compartido.',
    'Adresse e-mail': 'Correo electrónico',
    'Mot de passe': 'Contraseña',
    'Se connecter': 'Iniciar sesión',
    'Les comptes sont créés et autorisés par l’administrateur.': 'El administrador crea y autoriza las cuentas.',
    'Se déconnecter': 'Cerrar sesión',
    'VOTRE MAISON, BIEN DOCUMENTÉE': 'TU HOGAR, BIEN ORGANIZADO',
    'Tout est': 'Todo está',
    'à sa place.': 'en su sitio.',
    'Vos appareils et leurs modes d’emploi, toujours à portée de main.': 'Tus electrodomésticos y sus manuales, siempre a mano.',
    'appareils': 'aparatos',
    '1 appareil': '1 aparato',
    '{count} appareils': '{count} aparatos',
    'dans votre maison': 'en tu hogar',
    'espaces': 'estancias',
    '1 espace': '1 estancia',
    '{count} espaces': '{count} estancias',
    'Accès autorisé': 'Acceso autorizado',
    'Connexion à l’inventaire…': 'Conectando con el inventario…',
    'Modifications en attente': 'Cambios pendientes',
    'Envoi automatique vers votre inventaire…': 'Enviando automáticamente al inventario…',
    'Envoi des derniers changements…': 'Enviando los últimos cambios…',
    'Inventaire synchronisé': 'Inventario sincronizado',
    'Mis à jour à {time}': 'Actualizado a las {time}',
    'Modifications à rapprocher': 'Cambios por resolver',
    'Le même élément a été modifié sur plusieurs appareils. Choisissez la version à garder pour chaque conflit ; les autres changements seront fusionnés.': 'El mismo elemento se ha modificado en varios dispositivos. Elige qué versión conservar en cada conflicto; los demás cambios se combinarán.',
    'Garder ma version': 'Conservar mi versión',
    'Garder la version partagée': 'Conservar la versión compartida',
    'Choix requis': 'Se necesita una decisión',
    'Choisissez quelle version garder pour les éléments modifiés sur les deux appareils.': 'Elige qué versión conservar para los elementos modificados en ambos dispositivos.',
    'Les changements partagés sont à jour.': 'Los cambios compartidos están actualizados.',
    'Synchronisation des changements fusionnés': 'Sincronizando los cambios combinados',
    'Les modifications indépendantes sont réunies.': 'Los cambios independientes se han combinado.',
    'Synchronisation des choix…': 'Sincronizando las decisiones…',
    'Envoi de la version rapprochée.': 'Enviando la versión resuelta.',
    'Les versions sont réunies.': 'Las versiones se han combinado.',
    'Inventaire hors connexion': 'Inventario sin conexión',
    'Les droits seront revérifiés dès le retour de la connexion.': 'Los permisos se comprobarán al recuperar la conexión.',
    'Stockage local indisponible': 'Almacenamiento local no disponible',
    'Les changements ne seront pas conservés hors ligne.': 'Los cambios no se conservarán sin conexión.',
    'VOTRE INVENTAIRE': 'TU INVENTARIO',
    'Les appareils': 'Los aparatos',
    'Ajouter': 'Añadir',
    'Ajouter à mon inventaire': 'Añadir a mi inventario',
    'Marque, modèle, appareil…': 'Marca, modelo, aparato…',
    'Rechercher un appareil': 'Buscar un aparato',
    'Filtrer par pièce': 'Filtrar por estancia',
    'Tout': 'Todo',
    'Cuisine': 'Cocina',
    'Salon': 'Salón',
    'Buanderie': 'Lavadero',
    'Aucun appareil ne correspond à cette recherche.': 'Ningún aparato coincide con esta búsqueda.',
    'NAVIGUER AUTREMENT': 'OTRA FORMA DE EXPLORAR',
    'Par pièce': 'Por estancia',
    '3 espaces': '3 estancias',
    '2 appareils': '2 aparatos',
    '1 appareil': '1 aparato',
    'MANUELS ET JUSTIFICATIFS': 'MANUALES Y JUSTIFICANTES',
    'Documents': 'Documentos',
    '{count} fichier': '{count} archivo',
    '{count} fichiers': '{count} archivos',
    'Les PDF ajoutés aux appareils apparaîtront ici.': 'Los PDF añadidos a los aparatos aparecerán aquí.',
    'Vos documents restent privés et accessibles depuis vos appareils.': 'Tus documentos son privados y están disponibles en tus dispositivos.',
    'Navigation principale': 'Navegación principal',
    'Inventaire': 'Inventario',
    'Pièces': 'Estancias',
    'Ajouter un appareil': 'Añadir un aparato',
    'Plus': 'Más',
    'VOTRE MAISON S’AGRANDIT': 'AMPLÍA TU INVENTARIO',
    'Ajouter un appareil': 'Añadir un aparato',
    'Modifier l’appareil': 'Editar el aparato',
    'Nom de l’appareil': 'Nombre del aparato',
    'Ex. Réfrigérateur': 'Ej. Frigorífico',
    'Pièce': 'Estancia',
    'Autre': 'Otra',
    'Marque': 'Marca',
    'Ex. Bosch': 'Ej. Bosch',
    'Modèle': 'Modelo',
    'Référence du modèle': 'Referencia del modelo',
    'Numéro de série': 'Número de serie',
    'Date d’achat': 'Fecha de compra',
    'Fin de garantie': 'Fin de la garantía',
    '(facultatif)': '(opcional)',
    'Ajouter le mode d’emploi': 'Añadir el manual',
    'PDF · jusqu’à 20 Mo': 'PDF · hasta 20 MB',
    'Notes': 'Notas',
    'Informations utiles sur l’appareil': 'Información útil sobre el aparato',
    'Ajouter à mon inventaire': 'Añadir a mi inventario',
    'Fermer': 'Cerrar',
    'FICHE DE L’APPAREIL': 'FICHA DEL APARATO',
    'Aucun document ajouté pour le moment.': 'Todavía no se han añadido documentos.',
    'Mode d’emploi': 'Manual',
    'Facture': 'Factura',
    'Document': 'Documento',
    'Modifier la fiche': 'Editar la ficha',
    'Voir {name}': 'Ver {name}',
    'Ouvrir {name}': 'Abrir {name}',
    'Garantie non renseignée': 'Garantía sin indicar',
    'Date de fin de garantie non renseignée': 'No se ha indicado la fecha de fin de la garantía',
    'Garantie expirée': 'Garantía caducada',
    'Garantie terminée le {date}': 'Garantía finalizada el {date}',
    'Sous garantie · expire aujourd’hui': 'En garantía · vence hoy',
    'Sous garantie · encore {count} j': 'En garantía · quedan {count} días',
    'Sous garantie jusqu’au {date}': 'En garantía hasta el {date}',
    'jour': 'día',
    'jours': 'días',
    'appareil': 'aparato',
    'Mode d’emploi': 'Manual',
    'Ajouter un document': 'Añadir un documento',
    '{count} document': '{count} documento',
    '{count} documents': '{count} documentos',
    'Marque à renseigner': 'Marca pendiente',
    'Modèle non renseigné': 'Modelo sin indicar',
    'Appareil': 'Aparato',
    'Ce compte ne figure pas parmi les utilisateurs autorisés.': 'Esta cuenta no está entre las personas autorizadas.',
    'Vérification des droits d’accès…': 'Comprobando los permisos de acceso…',
    'Configuration Supabase manquante. Vérifiez supabase-config.js et le chargement du client.': 'Falta la configuración de Supabase. Comprueba supabase-config.js y la carga del cliente.',
    'Connexion…': 'Iniciando sesión…',
    'Connexion refusée. Vérifiez vos identifiants ou demandez l’accès à l’administrateur.': 'No se ha podido iniciar sesión. Comprueba tus datos o solicita acceso al administrador.',
    'Hors connexion. Les changements restent sur cet appareil.': 'Sin conexión. Los cambios permanecen en este dispositivo.',
    'L’inventaire a changé sur un autre appareil. Vos changements restent en attente pour éviter tout écrasement.': 'El inventario ha cambiado en otro dispositivo. Tus cambios quedan pendientes para evitar sobrescribirlos.',
    'Ce compte n’est pas autorisé à accéder à cet inventaire.': 'Esta cuenta no tiene permiso para acceder a este inventario.',
    'Connexion impossible. Vos changements locaux sont conservés et seront réessayés.': 'No se puede conectar. Tus cambios locales se conservan y se volverán a intentar.',
    'Envoi du document…': 'Enviando el documento…',
    'Téléversement sécurisé du PDF.': 'Carga segura del PDF.',
    'Document non envoyé': 'Documento no enviado',
    'Le PDF n’a pas pu être envoyé.': 'No se ha podido enviar el PDF.',
    'Impossible d’ouvrir ce document pour le moment.': 'No se puede abrir este documento ahora.',
    'Choisissez un PDF de 20 Mo maximum.': 'Elige un PDF de hasta 20 MB.',
    'Fiche mise à jour.': 'Ficha actualizada.',
    'Appareil ajouté.': 'Aparato añadido.',
    'Synchronisation en attente': 'Sincronización pendiente',
    'Vérifié à {time}': 'Comprobado a las {time}',
    'Mis à jour à {time}': 'Actualizado a las {time}',
    'Ouvrir {name}': 'Abrir {name}',
    'Des changements ne sont pas encore synchronisés. Se déconnecter les laissera sur cet appareil. Continuer ?': 'Hay cambios sin sincronizar. Si cierras sesión, permanecerán en este dispositivo. ¿Quieres continuar?',
    'Résolvez les modifications en conflit avant de continuer.': 'Resuelve los cambios en conflicto antes de continuar.',
    'Compte autorisé': 'Cuenta autorizada',
    'Mis à jour à las {time}': 'Actualizado a las {time}',
    'Vérifié à {time}': 'Comprobado a las {time}',
    'Aucun document': 'Ningún documento',
    'Reprise de la synchronisation…': 'Reanudando la sincronización…',
    'En attente de synchronisation.': 'Pendiente de sincronización.',
    'Synchronisation des changements fusionnés': 'Sincronizando los cambios combinados',
    'Les modifications indépendantes sont réunies.': 'Los cambios independientes se han combinado.',
    'Les changements partagés sont à jour.': 'Los cambios compartidos están actualizados.',
    'Envoi des derniers changements…': 'Enviando los últimos cambios…',
    'Envoi de la version rapprochée.': 'Enviando la versión resuelta.',
    'Synchronisation des choix…': 'Sincronizando las decisiones…',
    'Les versions sont réunies.': 'Las versiones se han combinado.',
    'Choix requis': 'Se necesita una decisión',
    'Choisissez quelle version garder pour les éléments modifiés sur les deux appareils.': 'Elige qué versión conservar para los elementos modificados en ambos dispositivos.',
    'Les droits seront revérifiés dès le retour de la connexion.': 'Los permisos se comprobarán al recuperar la conexión.',
    'Se déconnecter{profile}': 'Cerrar sesión{profile}',
    '({name})': '({name})'
  });

  function translate(locale, text, values = {}) {
    let result = locale === 'es-ES' ? (es[text] ?? text) : text;
    return result.replace(/\{(\w+)\}/g, (_, key) => String(values[key] ?? `{${key}}`));
  }
  function readLanguage(storage) {
    return storage.getItem(STORAGE_KEY) === 'es-ES' ? 'es-ES' : 'fr';
  }
  function applyTranslations(root, locale) {
    root.documentElement.lang = locale;
    const walker = root.createTreeWalker(root.documentElement, 4);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (['SCRIPT', 'STYLE'].includes(node.parentElement?.tagName)) continue;
      if (!node.__domesticSource) node.__domesticSource = node.textContent;
      const source = node.__domesticSource;
      const trimmed = source.trim();
      if (!trimmed) continue;
      const translated = translate(locale, trimmed);
      node.textContent = source.replace(trimmed, translated);
    }
    for (const element of root.querySelectorAll('[aria-label], [placeholder], [title], meta[name="description"], meta[name="apple-mobile-web-app-title"]')) {
      const original = attributeSources.get(element) || {};
      for (const attribute of ['aria-label', 'placeholder', 'title', 'content']) {
        if (!element.hasAttribute(attribute)) continue;
        if (original[attribute] === undefined) original[attribute] = element.getAttribute(attribute);
        element.setAttribute(attribute, translate(locale, original[attribute]));
      }
      attributeSources.set(element, original);
    }
    for (const picker of root.querySelectorAll('[data-language-select]')) picker.value = locale;
  }
  globalThis.DomesticI18n = Object.freeze({ STORAGE_KEY, translate, readLanguage, applyTranslations });
})();
