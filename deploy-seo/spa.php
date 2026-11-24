<?php

declare(strict_types=1);

const SITE_URL = 'https://friendlystayhomestay.in';

const PROPERTY_ROUTE_META = [
    [
        'slug' => 'kolapakkam-homestay',
        'dbId' => 1,
        'title' => 'Kolapakkam Homestay Chennai | AC Rooms & 2BHK from ₹1,500',
        'description' => 'Book Friendlystay Kolapakkam - furnished AC rooms & 2BHK flats near Thamizh Nagar, Gerugambakkam, Chennai 600128. WiFi, kitchen, parking from ₹1,500/night. WhatsApp +91 98409 20824.',
    ],
    [
        'slug' => 'mugalivakkam-homestay',
        'dbId' => 2,
        'title' => 'Mugalivakkam Homestay Chennai | Elite Rooms from ₹2,000',
        'description' => 'Book Friendlystay Elite Mugalivakkam - deluxe AC rooms with balcony views & dining hall near Karpaga Vinayagar Temple, Chennai 600125. WiFi, kitchen, parking from ₹2,000/night.',
    ],
    [
        'slug' => 'porur-homestay',
        'dbId' => 3,
        'title' => 'Porur Homestay Chennai | Furnished Rooms from ₹2,000',
        'description' => 'Book Friendlystay Prime Porur - furnished AC rooms with modular kitchen & lift near Pon Vidyashram School, Sai Nagar, Chennai 600116. WiFi, parking from ₹2,000/night.',
    ],
];

function propertyMeta(string $slug): ?array
{
    foreach (PROPERTY_ROUTE_META as $meta) {
        if ($meta['slug'] === $slug) {
            $names = ['1' => 'Friendlystay Homestay', '2' => 'Friendlystay Elite', '3' => 'Friendlystay Prime'];

            return $meta + [
                'name' => $names[$meta['dbId']] ?? 'Friendlystay property',
                'jsonld' => '{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://friendlystayhomestay.in/"},{"@type":"ListItem","position":2,"name":"Properties","item":"https://friendlystayhomestay.in/properties"},{"@type":"ListItem","position":3,"name":"' . ($names[$meta['dbId']] ?? '') . '","item":"https://friendlystayhomestay.in/properties/' . $slug . '"}]}',
            ];
        }
    }

    return null;
}

const ROUTES = [
    '/' => [
        'title' => 'Friendlystay Homestay Chennai | Furnished Rooms & 2BHK from ₹1,500/Night',
        'description' => 'Furnished rooms & 2BHK homestays in Kolapakkam, Mugalivakkam & Porur, Chennai. AC, WiFi, kitchen, parking from ₹1,500/night. Pet friendly & couple friendly. WhatsApp +91 98409 20824.',
    ],
    '/properties' => [
        'title' => 'Our Properties | Friendlystay Homestay Chennai - Kolapakkam, Mugalivakkam & Porur',
        'description' => 'Explore 3 furnished homestay properties in Chennai: Kolapakkam (₹1,500-₹3,000), Elite Mugalivakkam (₹2,000-₹4,000) and Prime Porur (₹2,000-₹4,000). AC, WiFi, kitchen, parking.',
    ],
    '/reviews' => [
        'title' => 'Guest Reviews | Friendlystay Homestay Chennai - Verified Stays',
        'description' => 'Read verified guest reviews of Friendlystay Homestay Chennai. Furnished rooms in Kolapakkam, Mugalivakkam & Porur rated by real guests. Share your own stay experience.',
    ],
    '/contact' => [
        'title' => 'Contact & Book | Friendlystay Homestay Chennai - +91 98409 20824',
        'description' => 'Book your furnished stay in Kolapakkam, Mugalivakkam or Porur, Chennai. WhatsApp +91 98409 20824, email info@friendlystay.com or send an enquiry - we reply within 30 minutes.',
    ],
    '/about' => [
        'title' => 'About Us | Friendlystay Homestay Chennai - Family-Run Stays in West Chennai',
        'description' => 'Learn about Friendlystay Homestay - a family-run homestay with furnished rooms and 2BHK flats in Kolapakkam, Mugalivakkam & Porur, Chennai. Clean, pet friendly, couple friendly stays from ₹1,500/night.',
        'jsonld' => '{"@context":"https://schema.org","@type":"AboutPage","name":"About Friendlystay Homestay Chennai","url":"https://friendlystayhomestay.in/about","description":"Family-run homestay offering furnished rooms and 2BHK flats in Kolapakkam, Mugalivakkam and Porur, west Chennai.","isPartOf":{"@id":"https://friendlystayhomestay.in/#website"},"about":{"@id":"https://friendlystayhomestay.in/#organization"}}',
    ],
    '/terms' => [
        'title' => 'Stay Policies | Friendlystay Homestay Chennai',
        'description' => 'Friendlystay Homestay policies: payment (₹1,000 advance, 5% online fee), free cancellation up to 48h before check-in, pet policy ₹500/stay, smoking rules and ID requirements.',
    ],
];

function routeMeta(string $path): array
{
    if ($path === '/admin' || str_starts_with($path, '/admin/')) {
        return [
            'title' => 'Admin | Friendlystay Homestay Chennai',
            'description' => 'Administrative panel for Friendlystay Homestay.',
            'noindex' => true,
        ];
    }

    if (str_starts_with($path, '/properties/')) {
        $slug = trim(substr($path, strlen('/properties/')), '/');
        $property = propertyMeta($slug);

        return $property ?? (ROUTES['/properties'] + ['canonical' => '/properties']);
    }

    return ROUTES[$path] ?? ROUTES['/'];
}

function inject(string $html, string $pattern, string $replacement): string
{
    $result = preg_replace($pattern, $replacement, $html, 1);

    return $result ?? $html;
}

$path = parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH) ?: '/';

if (strlen($path) > 1) {
    $path = rtrim($path, '/');
}

$meta = routeMeta($path);
$canonicalPath = $meta['canonical'] ?? $path;
$canonical = SITE_URL . ($canonicalPath === '/' ? '/' : $canonicalPath);

$title = htmlspecialchars($meta['title'], ENT_QUOTES, 'UTF-8');
$description = htmlspecialchars($meta['description'], ENT_QUOTES, 'UTF-8');

$html = file_get_contents(__DIR__ . '/index.html');

if ($html === false) {
    http_response_code(500);
    exit('index.html not found');
}

$html = inject($html, '~<title>.*?</title>~is', '<title>' . $title . '</title>');
$html = inject($html, '~<meta name="description" content="[^"]*"~i', '<meta name="description" content="' . $description . '"');
$html = inject($html, '~<link rel="canonical" href="[^"]*"~i', '<link rel="canonical" href="' . $canonical . '"');
$html = inject($html, '~<meta property="og:title" content="[^"]*"~i', '<meta property="og:title" content="' . $title . '"');
$html = inject($html, '~<meta property="og:description" content="[^"]*"~i', '<meta property="og:description" content="' . $description . '"');
$html = inject($html, '~<meta property="og:url" content="[^"]*"~i', '<meta property="og:url" content="' . $canonical . '"');
$html = inject($html, '~<meta name="twitter:title" content="[^"]*"~i', '<meta name="twitter:title" content="' . $title . '"');
$html = inject($html, '~<meta name="twitter:description" content="[^"]*"~i', '<meta name="twitter:description" content="' . $description . '"');

if (!empty($meta['noindex'])) {
    $html = inject($html, '~<meta name="robots" content="[^"]*"~i', '<meta name="robots" content="noindex, nofollow, noarchive"');
}

if (!empty($meta['jsonld'])) {
    $block = '<script type="application/ld+json">' . $meta['jsonld'] . '</script>';
    $html = str_replace('</head>', $block . '</head>', $html, $count);
}

header('Content-Type: text/html; charset=UTF-8');
header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');
header('Pragma: no-cache');

echo $html;