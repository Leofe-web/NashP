<?php
$file = __DIR__ . '/resume/Nash_Mendez_Resume.pdf';

if (!file_exists($file)) {
    http_response_code(404);
    echo 'File not found.';
    exit;
}

header('Content-Description: File Transfer');
header('Content-Type: application/pdf');
header('Content-Disposition: attachment; filename="Nash_Mendez_Resume.pdf"');
header('Content-Length: ' . filesize($file));
header('Cache-Control: must-revalidate');
header('Pragma: public');

ob_clean();
flush();
readfile($file);
exit;
