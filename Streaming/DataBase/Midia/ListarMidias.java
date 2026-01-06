import java.sql.*;

public class ListarMidias {

    public static void main(String[] args) {
        String url = "String url = jdbc:mysql://localhost:3306/mysql";
        String user = "root";
        String password = "";

        String sql = "SELECT * FROM midias";

        try (Connection conn = DriverManager.getConnection(url, user, password);
             Statement stmt = conn.createStatement();
             ResultSet rs = stmt.executeQuery(sql)) {

            System.out.println("Catálogo de Filmes e Séries:");
            System.out.println("-----------------------------------------------------------");

            while (rs.next()) {
                System.out.println("Nome: " + rs.getString("nome"));
                System.out.println("Tipo: " + rs.getString("tipo"));
                System.out.println("Ano: " + rs.getInt("ano"));
                System.out.println("Diretor: " + rs.getString("diretor"));
                System.out.println("Elenco: " + rs.getString("elenco"));
                System.out.println("Sinopse: " + rs.getString("sinopse"));
                System.out.println("-----------------------------------------------------------");
            }

        } catch (SQLException e) {
            System.err.println("Erro ao conectar ou buscar dados: " + e.getMessage());
        }
    }
}
