<?php

foreach (['/tmp/views', '/tmp/cache', '/tmp/sessions'] as $dir) {
    if (! is_dir($dir)) {
        mkdir($dir, 0777, true);
    }
}

$sqlitePath = '/tmp/database.sqlite';
if (! file_exists($sqlitePath)) {
    touch($sqlitePath);
}

require __DIR__ . '/../public/index.php';
