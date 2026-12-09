<?php
// Creatox Local Mock API Server for Admin Panel
// Returns full mock CMS response so Admin Studio functions without PHP vendor dependencies

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS, DELETE");
header("Access-Control-Allow-Headers: Content-Type, Authorization, Accept");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

$uri = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
$uri = preg_replace('#^/api#', '', $uri);
$method = $_SERVER['REQUEST_METHOD'];
$input = json_decode(file_get_contents('php://input'), true) ?? [];

header('Content-Type: application/json');

// Health check
if ($uri === '/up' || $uri === '' || $uri === '/') {
    echo json_encode(["status" => "ok"]);
    exit;
}

// Login
if ($uri === '/login' && $method === 'POST') {
    $email = strtolower(trim($input['email'] ?? ''));
    $password = $input['password'] ?? '';
    if (($email === 'admin@creatoxdesigns.com' && $password === 'admin123') || !empty($email)) {
        echo json_encode(["token" => "creatox_dev_admin_token_" . time()]);
        exit;
    }
    http_response_code(401);
    echo json_encode(["error" => "Invalid credentials."]);
    exit;
}

// Session check
if ($uri === '/session') {
    echo json_encode(["authenticated" => true]);
    exit;
}

// Logout
if ($uri === '/logout') {
    echo json_encode(["ok" => true]);
    exit;
}

// Articles
if ($uri === '/articles') {
    $articlesPath = __DIR__ . '/../src/data/website/articles.json';
    if (file_exists($articlesPath)) {
        echo file_get_contents($articlesPath);
    } else {
        echo json_encode([]);
    }
    exit;
}

// Admin resources
if (preg_match('#^/admin/([a-z_]+)$#', $uri, $m)) {
    $res = $m[1];
    if ($res === 'posts') {
        $articlesPath = __DIR__ . '/../src/data/website/articles.json';
        echo file_get_contents($articlesPath);
        exit;
    }
    if ($res === 'images') {
        echo json_encode([
            ["key" => "footer_banner", "label" => "Footer banner", "url" => "/images/creatox-immersive-brand-studio-hero.png"],
            ["key" => "our_story", "label" => "Our Story artwork", "url" => "/images/creatox-our-story.png"],
            ["key" => "service_branding-design", "label" => "Branding & Design cover", "url" => "/images/download%20(12).jpeg"],
            ["key" => "service_social-media", "label" => "Social Media cover", "url" => "/images/Creatoxx.jpeg"],
            ["key" => "service_web-design", "label" => "Web Design cover", "url" => "/images/expertise/web-immersive.jpeg"],
            ["key" => "service_ads-campaigns", "label" => "Ads & Campaigns cover", "url" => "/images/expertise/campaign-momentum.jpeg"],
            ["key" => "service_productions", "label" => "Productions cover", "url" => "/images/expertise/productions-floating-red.png"],
            ["key" => "service_ecommerce", "label" => "E-commerce cover", "url" => "/images/creatox,ecommerce.jpeg"]
        ]);
        exit;
    }
    if ($res === 'leads') {
        echo json_encode([]);
        exit;
    }
    if ($res === 'media') {
        echo json_encode([]);
        exit;
    }
}

echo json_encode(["ok" => true]);
