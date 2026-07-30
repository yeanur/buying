<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Content-Type: application/json; charset=UTF-8");
header("Cache-Control: no-store, no-cache, must-revalidate, max-age=0");
header("Cache-Control: post-check=0, pre-check=0", false);
header("Pragma: no-cache");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

require_once __DIR__ . '/db_config.php';

// Auto-Ensure all MySQL tables exist on cPanel database
@$conn->query("CREATE TABLE IF NOT EXISTS `site_settings` (
  `id` INT PRIMARY KEY AUTO_INCREMENT,
  `companyName` VARCHAR(255) NOT NULL,
  `phoneNumber` VARCHAR(50) NOT NULL,
  `phoneInt` VARCHAR(50) NOT NULL,
  `whatsappUrl` TEXT NOT NULL,
  `email` VARCHAR(255) NOT NULL,
  `logoUrl` LONGTEXT,
  `heroImageUrl` LONGTEXT,
  `facebookUrl` TEXT,
  `youtubeUrl` TEXT,
  `xUrl` TEXT,
  `instagramUrl` TEXT,
  `instagramHandle` VARCHAR(100),
  `instagramFollowers` VARCHAR(50),
  `instagramPostsCount` VARCHAR(50),
  `developerCredit` VARCHAR(255),
  `isMaintenanceMode` TINYINT(1) DEFAULT 0,
  `maintenanceMessage` TEXT,
  `updatedAt` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci");
@$conn->query("ALTER TABLE site_settings ADD COLUMN heroImageUrl LONGTEXT NULL");

@$conn->query("CREATE TABLE IF NOT EXISTS `services` (
  `id` VARCHAR(100) PRIMARY KEY,
  `title` VARCHAR(255) NOT NULL,
  `shortDescription` TEXT NOT NULL,
  `iconName` VARCHAR(100) NOT NULL,
  `fullDescription` LONGTEXT,
  `imageUrl` LONGTEXT,
  `extraData` LONGTEXT,
  `createdAt` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci");

@$conn->query("CREATE TABLE IF NOT EXISTS `instagram_posts` (
  `id` BIGINT PRIMARY KEY,
  `title` VARCHAR(255) NOT NULL,
  `imageUrl` LONGTEXT NOT NULL,
  `likes` VARCHAR(50) DEFAULT '0',
  `comments` VARCHAR(50) DEFAULT '0',
  `postUrl` TEXT,
  `createdAt` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci");

@$conn->query("CREATE TABLE IF NOT EXISTS `faqs` (
  `id` INT PRIMARY KEY AUTO_INCREMENT,
  `question` TEXT NOT NULL,
  `answer` TEXT NOT NULL,
  `createdAt` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci");

@$conn->query("CREATE TABLE IF NOT EXISTS `testimonials` (
  `id` VARCHAR(100) PRIMARY KEY,
  `name` VARCHAR(255) NOT NULL,
  `location` VARCHAR(255) NOT NULL,
  `text` TEXT NOT NULL,
  `rating` INT DEFAULT 5,
  `date` VARCHAR(100),
  `createdAt` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci");

@$conn->query("CREATE TABLE IF NOT EXISTS `clients` (
  `id` VARCHAR(100) PRIMARY KEY,
  `clientName` VARCHAR(255) NOT NULL,
  `email` VARCHAR(255) UNIQUE NOT NULL,
  `password` VARCHAR(255) NOT NULL,
  `phone` VARCHAR(100),
  `status` ENUM('active', 'suspended') DEFAULT 'active',
  `createdAt` DATE,
  `updatedAt` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci");

@$conn->query("ALTER TABLE services ADD COLUMN extraData LONGTEXT NULL");

$action = $_GET['action'] ?? '';

// 1. GET ALL DATA
if ($action === 'get_data' || $_SERVER['REQUEST_METHOD'] === 'GET') {
    $site_settings = null;
    $res = $conn->query("SELECT * FROM site_settings LIMIT 1");
    if ($res && $res->num_rows > 0) {
        $site_settings = $res->fetch_assoc();
        if (isset($site_settings['isMaintenanceMode'])) {
            $site_settings['isMaintenanceMode'] = (bool)$site_settings['isMaintenanceMode'];
        }
    }

    // Ensure extraData column exists in services table for full article & gallery persistence
    @$conn->query("ALTER TABLE services ADD COLUMN extraData LONGTEXT NULL");

    $services = [];
    $res = $conn->query("SELECT * FROM services");
    if ($res) {
        while ($row = $res->fetch_assoc()) {
            $extra = [];
            if (!empty($row['extraData'])) {
                $decoded = json_decode($row['extraData'], true);
                if (is_array($decoded)) {
                    $extra = $decoded;
                }
            }

            $shortDesc = $row['shortDescription'] ?? $row['shortDesc'] ?? $extra['shortDesc'] ?? $extra['shortDescription'] ?? '';
            $fullDesc = $row['fullDescription'] ?? $row['fullDesc'] ?? $extra['fullDesc'] ?? $extra['detailedDesc'] ?? $shortDesc;
            $icon = $row['iconName'] ?? $row['icon'] ?? $extra['iconName'] ?? $extra['icon'] ?? 'Wind';

            $srv = [
                'id' => $row['id'],
                'title' => $row['title'],
                'shortDesc' => $shortDesc,
                'shortDescription' => $shortDesc,
                'fullDesc' => $fullDesc,
                'fullDescription' => $fullDesc,
                'detailedDesc' => $extra['detailedDesc'] ?? $fullDesc,
                'middleText' => $extra['middleText'] ?? '',
                'concludingText' => $extra['concludingText'] ?? '',
                'iconName' => $icon,
                'icon' => $icon,
                'imageUrl' => $row['imageUrl'] ?? '',
                'features' => !empty($extra['features']) && is_array($extra['features']) ? $extra['features'] : ['شراء فوري', 'دفع كاش', 'نقل مجاني'],
                'itemsList' => !empty($extra['itemsList']) && is_array($extra['itemsList']) ? $extra['itemsList'] : ['معاينة وفك مجاني', 'دفع كاش فوري', 'نقل بدون رسوم'],
                'numberedPoints' => !empty($extra['numberedPoints']) && is_array($extra['numberedPoints']) ? $extra['numberedPoints'] : [],
                'galleryImages' => !empty($extra['galleryImages']) && is_array($extra['galleryImages']) ? $extra['galleryImages'] : (!empty($row['imageUrl']) ? [$row['imageUrl']] : [])
            ];

            $services[] = $srv;
        }
    }

    $faqs = [];
    $res = $conn->query("SELECT * FROM faqs");
    if ($res) {
        while ($row = $res->fetch_assoc()) {
            $faqs[] = $row;
        }
    }

    $testimonials = [];
    $res = $conn->query("SELECT * FROM testimonials");
    if ($res) {
        while ($row = $res->fetch_assoc()) {
            if (isset($row['rating'])) {
                $row['rating'] = (int)$row['rating'];
            }
            $testimonials[] = $row;
        }
    }

    $instagram = [];
    $res = $conn->query("SELECT * FROM instagram_posts ORDER BY id DESC");
    if ($res) {
        while ($row = $res->fetch_assoc()) {
            if (isset($row['id'])) {
                $row['id'] = (int)$row['id'];
            }
            $instagram[] = $row;
        }
    }

    $clients = [];
    $res = $conn->query("SELECT * FROM clients");
    if ($res) {
        while ($row = $res->fetch_assoc()) {
            $clients[] = $row;
        }
    }

    echo json_encode([
        "status" => "success",
        "siteSettings" => $site_settings,
        "services" => $services,
        "faqs" => $faqs,
        "testimonials" => $testimonials,
        "instagramPosts" => $instagram,
        "clients" => $clients
    ]);
    exit();
}

// 2. POST SAVE ACTIONS
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $input = json_decode(file_get_contents('php://input'), true);
    
    // Save Site Settings
    if (($action === 'save_settings' || $action === 'save_site_settings') && !empty($input)) {
        $stmt = $conn->prepare("INSERT INTO site_settings (id, companyName, phoneNumber, phoneInt, whatsappUrl, email, logoUrl, heroImageUrl, facebookUrl, youtubeUrl, xUrl, instagramUrl, instagramHandle, instagramFollowers, instagramPostsCount, developerCredit, isMaintenanceMode, maintenanceMessage)
        VALUES (1, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ON DUPLICATE KEY UPDATE
        companyName=?, phoneNumber=?, phoneInt=?, whatsappUrl=?, email=?, logoUrl=?, heroImageUrl=?, facebookUrl=?, youtubeUrl=?, xUrl=?, instagramUrl=?, instagramHandle=?, instagramFollowers=?, instagramPostsCount=?, developerCredit=?, isMaintenanceMode=?, maintenanceMessage=?");
        
        $mMode = !empty($input['isMaintenanceMode']) ? 1 : 0;
        $logo = $input['logoUrl'] ?? '';
        $heroImg = $input['heroImageUrl'] ?? '';
        $fb = $input['facebookUrl'] ?? '';
        $yt = $input['youtubeUrl'] ?? '';
        $x = $input['xUrl'] ?? '';
        $ig = $input['instagramUrl'] ?? '';
        $igH = $input['instagramHandle'] ?? '';
        $igF = $input['instagramFollowers'] ?? '';
        $igP = $input['instagramPostsCount'] ?? '';
        $dev = $input['developerCredit'] ?? '';
        $mMsg = $input['maintenanceMessage'] ?? '';
        
        $stmt->bind_param("sssssssssssssssis" . "sssssssssssssssis",
            $input['companyName'], $input['phoneNumber'], $input['phoneInt'], $input['whatsappUrl'], $input['email'], $logo, $heroImg, $fb, $yt, $x, $ig, $igH, $igF, $igP, $dev, $mMode, $mMsg,
            $input['companyName'], $input['phoneNumber'], $input['phoneInt'], $input['whatsappUrl'], $input['email'], $logo, $heroImg, $fb, $yt, $x, $ig, $igH, $igF, $igP, $dev, $mMode, $mMsg
        );
        
        if ($stmt->execute()) {
            echo json_encode(["status" => "success", "message" => "Settings saved successfully"]);
        } else {
            echo json_encode(["status" => "error", "message" => $stmt->error]);
        }
        exit();
    }

    // Save Services
    if ($action === 'save_services' && is_array($input)) {
        @$conn->query("ALTER TABLE services ADD COLUMN extraData LONGTEXT NULL");
        $conn->query("TRUNCATE TABLE services");
        $stmt = $conn->prepare("INSERT INTO services (id, title, shortDescription, iconName, fullDescription, imageUrl, extraData) VALUES (?, ?, ?, ?, ?, ?, ?)");
        foreach ($input as $srv) {
            $id = $srv['id'] ?? ('srv-' . time());
            $title = $srv['title'] ?? '';
            $shortDesc = $srv['shortDesc'] ?? $srv['shortDescription'] ?? '';
            $icon = $srv['iconName'] ?? $srv['icon'] ?? 'Wind';
            $fullDesc = $srv['fullDesc'] ?? $srv['fullDescription'] ?? $srv['detailedDesc'] ?? '';
            $img = $srv['imageUrl'] ?? '';

            $extra = [
                'shortDesc' => $shortDesc,
                'fullDesc' => $fullDesc,
                'detailedDesc' => $srv['detailedDesc'] ?? $fullDesc,
                'middleText' => $srv['middleText'] ?? '',
                'concludingText' => $srv['concludingText'] ?? '',
                'features' => !empty($srv['features']) && is_array($srv['features']) ? $srv['features'] : [],
                'itemsList' => !empty($srv['itemsList']) && is_array($srv['itemsList']) ? $srv['itemsList'] : [],
                'numberedPoints' => !empty($srv['numberedPoints']) && is_array($srv['numberedPoints']) ? $srv['numberedPoints'] : [],
                'galleryImages' => !empty($srv['galleryImages']) && is_array($srv['galleryImages']) ? $srv['galleryImages'] : (!empty($img) ? [$img] : []),
                'icon' => $icon,
                'iconName' => $icon
            ];
            $extraJson = json_encode($extra, JSON_UNESCAPED_UNICODE);

            $stmt->bind_param("sssssss", $id, $title, $shortDesc, $icon, $fullDesc, $img, $extraJson);
            $stmt->execute();
        }
        echo json_encode(["status" => "success", "message" => "Services saved successfully"]);
        exit();
    }

    // Save FAQs
    if ($action === 'save_faqs' && is_array($input)) {
        $conn->query("TRUNCATE TABLE faqs");
        $stmt = $conn->prepare("INSERT INTO faqs (id, question, answer) VALUES (?, ?, ?)");
        foreach ($input as $faq) {
            $id = (int)($faq['id'] ?? 0);
            $q = $faq['question'] ?? '';
            $a = $faq['answer'] ?? '';
            $stmt->bind_param("iss", $id, $q, $a);
            $stmt->execute();
        }
        echo json_encode(["status" => "success", "message" => "FAQs saved successfully"]);
        exit();
    }

    // Save Testimonials
    if ($action === 'save_testimonials' && is_array($input)) {
        $conn->query("TRUNCATE TABLE testimonials");
        $stmt = $conn->prepare("INSERT INTO testimonials (id, name, location, text, rating, date) VALUES (?, ?, ?, ?, ?, ?)");
        foreach ($input as $t) {
            $id = $t['id'] ?? '';
            $name = $t['name'] ?? '';
            $loc = $t['location'] ?? '';
            $txt = $t['text'] ?? '';
            $rating = (int)($t['rating'] ?? 5);
            $date = $t['date'] ?? '';
            $stmt->bind_param("ssssis", $id, $name, $loc, $txt, $rating, $date);
            $stmt->execute();
        }
        echo json_encode(["status" => "success", "message" => "Testimonials saved successfully"]);
        exit();
    }

    // Save Instagram Posts
    if ($action === 'save_instagram' && is_array($input)) {
        $conn->query("TRUNCATE TABLE instagram_posts");
        $stmt = $conn->prepare("INSERT INTO instagram_posts (id, title, imageUrl, likes, comments, postUrl) VALUES (?, ?, ?, ?, ?, ?)");
        foreach ($input as $post) {
            $id = (int)($post['id'] ?? 0);
            $title = $post['title'] ?? '';
            $img = $post['imageUrl'] ?? '';
            $likes = (string)($post['likes'] ?? '0');
            $comments = (string)($post['comments'] ?? '0');
            $postUrl = $post['postUrl'] ?? '';
            $stmt->bind_param("isssss", $id, $title, $img, $likes, $comments, $postUrl);
            $stmt->execute();
        }
        echo json_encode(["status" => "success", "message" => "Instagram posts saved successfully"]);
        exit();
    }

    // Save Clients
    if ($action === 'save_clients' && is_array($input)) {
        $conn->query("TRUNCATE TABLE clients");
        $stmt = $conn->prepare("INSERT INTO clients (id, clientName, email, password, phone, status, createdAt) VALUES (?, ?, ?, ?, ?, ?, ?)");
        foreach ($input as $c) {
            $id = $c['id'] ?? '';
            $name = $c['clientName'] ?? '';
            $email = $c['email'] ?? '';
            $pass = $c['password'] ?? '';
            $phone = $c['phone'] ?? '';
            $status = $c['status'] ?? 'active';
            $created = $c['createdAt'] ?? date('Y-m-d');
            $stmt->bind_param("sssssss", $id, $name, $email, $pass, $phone, $status, $created);
            $stmt->execute();
        }
        echo json_encode(["status" => "success", "message" => "Clients saved successfully"]);
        exit();
    }
}

echo json_encode(["status" => "error", "message" => "Invalid endpoint or method"]);
?>
