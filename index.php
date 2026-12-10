<?php
session_save_path(__DIR__ . '/tmp');
session_start();

$page = $_GET['page'] ?? 'accueil';

if (
    !is_string($page) ||
    !preg_match('/^[A-Za-z0-9_-]{1,50}$/D', $page) ||
    !is_file(__DIR__ . '/pages/' . $page . '.php')
) {
    require __DIR__ . '/404.php'; // envoie le code 404 et affiche la page d'erreur
    exit();
}

include __DIR__ . '/head.php';
include __DIR__ . '/pages/' . $page . '.php';
include __DIR__ . '/footer.php';
?>