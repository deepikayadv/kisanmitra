

package dao;

import database.DBConnection;
import model.Farmer;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.ArrayList;

public class FarmerDAO {

    // Register a new farmer
    public boolean registerFarmer(Farmer farmer) {

        String sql = "INSERT INTO farmers (name, phone, location) VALUES (?, ?, ?)";

        try (
            Connection con = DBConnection.getConnection();
            PreparedStatement ps = con.prepareStatement(sql)
        ) {
            ps.setString(1, farmer.getName());
            ps.setString(2, farmer.getPhone());
            ps.setString(3, farmer.getLocation());

            return ps.executeUpdate() > 0;

        } catch (SQLException e) {
            System.out.println("Error registering farmer: " + e.getMessage());
            return false;
        }
    }

    // View all registered farmers
    public void viewAllFarmers() {

        String sql = "SELECT * FROM farmers";

        try (
            Connection con = DBConnection.getConnection();
            PreparedStatement ps = con.prepareStatement(sql);
            ResultSet rs = ps.executeQuery()
        ) {
            System.out.println("\n================================");
            System.out.println("       REGISTERED FARMERS");
            System.out.println("================================");

            boolean found = false;

            while (rs.next()) {
                found = true;

                System.out.println("Farmer ID: " + rs.getInt("farmer_id"));
                System.out.println("Name: " + rs.getString("name"));
                System.out.println("Phone: " + rs.getString("phone"));
                System.out.println("Location: " + rs.getString("location"));
                System.out.println("--------------------------------");
            }

            if (!found) {
                System.out.println("No farmers registered yet.");
            }

        } catch (SQLException e) {
            System.out.println("Error retrieving farmers: " + e.getMessage());
        }
    }

    // Retrieve all farmers into an ArrayList
    public ArrayList<Farmer> getAllFarmers() {

        ArrayList<Farmer> farmers = new ArrayList<>();

        String sql = "SELECT * FROM farmers";

        try (
            Connection con = DBConnection.getConnection();
            PreparedStatement ps = con.prepareStatement(sql);
            ResultSet rs = ps.executeQuery()
        ) {
            while (rs.next()) {

                Farmer farmer = new Farmer(
                    rs.getInt("farmer_id"),
                    rs.getString("name"),
                    rs.getString("phone"),
                    rs.getString("location")
                );

                farmers.add(farmer);
            }

        } catch (SQLException e) {
            System.out.println("Error retrieving farmers: " + e.getMessage());
        }

        return farmers;
    }

    // Update farmer details
    public boolean updateFarmer(int farmerId, String name,
                                String phone, String location) {

        String sql = "UPDATE farmers SET name = ?, phone = ?, location = ? WHERE farmer_id = ?";

        try (
            Connection con = DBConnection.getConnection();
            PreparedStatement ps = con.prepareStatement(sql)
        ) {
            ps.setString(1, name);
            ps.setString(2, phone);
            ps.setString(3, location);
            ps.setInt(4, farmerId);

            return ps.executeUpdate() > 0;

        } catch (SQLException e) {
            System.out.println("Error updating farmer: " + e.getMessage());
            return false;
        }
    }

    // Delete a farmer
    public boolean deleteFarmer(int farmerId) {

        String sql = "DELETE FROM farmers WHERE farmer_id = ?";

        try (
            Connection con = DBConnection.getConnection();
            PreparedStatement ps = con.prepareStatement(sql)
        ) {
            ps.setInt(1, farmerId);

            int rows = ps.executeUpdate();

            return rows > 0;

        } catch (SQLException e) {
            System.out.println("Error deleting farmer: " + e.getMessage());
            return false;
        }
    }
}
