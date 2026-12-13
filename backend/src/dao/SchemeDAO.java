
package dao;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.ArrayList;

import database.DBConnection;
import model.Scheme;

public class SchemeDAO {

    // Method to display all government schemes
    public ArrayList<Scheme> viewAllSchemes() throws SQLException {

        ArrayList<Scheme> schemes = new ArrayList<>();

        String query = "SELECT * FROM government_schemes";

        try (
            Connection con = DBConnection.getConnection();
            PreparedStatement ps = con.prepareStatement(query);
            ResultSet rs = ps.executeQuery()
        ) {

            while (rs.next()) {

                Scheme scheme = new Scheme(
                    rs.getInt("scheme_id"),
                    rs.getString("scheme_name"),
                    rs.getString("description"),
                    rs.getString("benefits"),
                    rs.getString("eligibility")
                );

                schemes.add(scheme);
            }
        }

        return schemes;
    }

    // Method to search a government scheme
    public ArrayList<Scheme> searchScheme(String name)
            throws SQLException {

        ArrayList<Scheme> schemes = new ArrayList<>();

        String query = "SELECT * FROM government_schemes "
                     + "WHERE scheme_name LIKE ?";

        try (
            Connection con = DBConnection.getConnection();
            PreparedStatement ps = con.prepareStatement(query)
        ) {

            ps.setString(1, "%" + name + "%");

            try (ResultSet rs = ps.executeQuery()) {

                while (rs.next()) {

                    Scheme scheme = new Scheme(
                        rs.getInt("scheme_id"),
                        rs.getString("scheme_name"),
                        rs.getString("description"),
                        rs.getString("benefits"),
                        rs.getString("eligibility")
                    );

                    schemes.add(scheme);
                }
            }
        }

        return schemes;
    }
}

