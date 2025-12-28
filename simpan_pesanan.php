<?php
include 'koneksi.php';
$data = json_decode(file_get_contents("php://input"), true);

if ($data) {
    $nama = $data['nama'];
    $menu = $data['menu'];
    $alamat = $data['alamat'];
    
    $query = "INSERT INTO pesanan (nama_pelanggan, menu, alamat) VALUES ('$nama', '$menu', '$alamat')";
    if (mysqli_query($conn, $query)) {
        echo json_encode(["status" => "success"]);
    } else {
        echo json_encode(["status" => "error", "message" => mysqli_error($conn)]);
    }
} else { echo json_encode(["status" => "error"]); }
?>