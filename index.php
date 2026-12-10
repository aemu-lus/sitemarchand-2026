<?php
$page = $_GET['page'] ?? 'accueil';


$pagesAutorisees = ['admin', 'connexion', 'connexionClient', 'contact', 'historique_commandes', 'inscription', 'mentions_legales', 'panier', 'produits_details', 'produits'];
if (!is_string($page) || !in_array($page, $pagesAutorisees, true)) {
    require __DIR__ . '/404.php'; // envoie le code 404 et affiche la page d'erreur
    exit();
}


include './head.php';
include $page.'.php';
include './footer.php';
?>