<?php
include "conexao.php";

$data = json_decode(file_get_contents("php://input"));

$email = $data->email;
$senha = md5($data->senha);

$sql = "SELECT * FROM users WHERE email='$email' AND senha='$senha'";
$res = $conn->query($sql);

if ($res->num_rows > 0) {
  echo json_encode(["status" => "ok"]);
} else {
  echo json_encode(["status" => "erro"]);
}
