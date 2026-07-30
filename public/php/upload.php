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

$uploadDir = __DIR__ . '/../uploads/';

if (!file_exists($uploadDir)) {
    mkdir($uploadDir, 0755, true);
}

// 1. Check if multipart file upload
if (isset($_FILES['file']) && $_FILES['file']['error'] === UPLOAD_ERR_OK) {
    $fileTmpPath = $_FILES['file']['tmp_name'];
    $fileName = $_FILES['file']['name'];
    $fileExtension = strtolower(pathinfo($fileName, PATHINFO_EXTENSION));
    
    $allowedExtensions = ['jpg', 'jpeg', 'png', 'gif', 'webp', 'svg'];
    if (!in_array($fileExtension, $allowedExtensions)) {
        $fileExtension = 'jpg';
    }
    
    $newFileName = 'img_' . time() . '_' . rand(1000, 9999) . '.' . $fileExtension;
    $destPath = $uploadDir . $newFileName;
    
    if (move_uploaded_file($fileTmpPath, $destPath)) {
        echo json_encode([
            "success" => true,
            "url" => "/uploads/" . $newFileName
        ]);
        exit();
    } else {
        echo json_encode(["error" => "Failed to move uploaded file"]);
        exit();
    }
}

// 2. Check if JSON Base64 payload
$input = json_decode(file_get_contents('php://input'), true);
if ($input && !empty($input['imageBase64'])) {
    $imageBase64 = $input['imageBase64'];
    $fileName = $input['fileName'] ?? '';
    
    if (preg_match('/^data:image\/(\w+);base64,/', $imageBase64, $type)) {
        $data = substr($imageBase64, strpos($imageBase64, ',') + 1);
        $ext = strtolower($type[1]);
        if (!in_array($ext, ['jpg', 'jpeg', 'png', 'gif', 'webp', 'svg'])) {
            $ext = 'jpg';
        }
        
        $data = base64_decode($data);
        if ($data !== false) {
            $cleanName = 'img_' . time() . '_' . rand(1000, 9999) . '.' . $ext;
            $destPath = $uploadDir . $cleanName;
            
            if (file_put_contents($destPath, $data)) {
                echo json_encode([
                    "success" => true,
                    "url" => "/uploads/" . $cleanName
                ]);
                exit();
            }
        }
    }
}

echo json_encode(["error" => "No file or valid base64 image provided"]);
?>
