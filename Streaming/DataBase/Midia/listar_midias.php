<?php include 'conexao.php'; ?>

<!DOCTYPE html>
<html lang="pt-br">
<head>
    <meta charset="UTF-8">
    <title>Catálogo de Filmes e Séries</title>
    <style>
        table {
            width: 100%;
            border-collapse: collapse;
        }
        th, td {
            border: 1px solid #ccc;
            padding: 8px;
        }
        th {
            background-color: #f2f2f2;
        }
    </style>
</head>
<body>
    <h1>Catálogo de Filmes e Séries</h1>
    <table>
        <tr>
            <th>Nome</th>
            <th>Tipo</th>
            <th>Sinopse</th>
            <th>Elenco</th>
            <th>Ano</th>
            <th>Diretor</th>
            <th>Link</th>
        </tr>
        <?php
        $sql = "SELECT * FROM midias";
        $result = $conn->query($sql);

        if ($result->num_rows > 0):
            while ($row = $result->fetch_assoc()):
        ?>
        <tr>
            <td><?= htmlspecialchars($row["nome"]) ?></td>
            <td><?= $row["tipo"] ?></td>
            <td><?= htmlspecialchars($row["sinopse"]) ?></td>
            <td><?= htmlspecialchars($row["elenco"]) ?></td>
            <td><?= $row["ano"] ?></td>
            <td><?= htmlspecialchars($row["diretor"]) ?></td>
            <td><?= htmlspecialchars($row["link"]) ?></td>
        </tr>
        <?php endwhile; else: ?>
        <tr><td colspan="6">Nenhuma mídia cadastrada.</td></tr>
        <?php endif; ?>
    </table>
</body>
</html>
