<?php
include "conexao.php";

$sql = "SELECT * FROM filmes";
$res = $conn->query($sql);

$filmes = [];

while ($row = $res->fetch_assoc()) {
  $filmes[] = $row;
}

echo json_encode($filmes);
