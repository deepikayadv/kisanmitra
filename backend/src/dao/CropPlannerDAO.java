
package dao;

import database.DBConnection;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.Scanner;

public class CropPlannerDAO {

  private Scanner sc;

public CropPlannerDAO(Scanner sc) {
    this.sc = sc;
}

    // 1. ADD CROP PLAN
    public void addCropPlan() {

        try {
            Connection con = DBConnection.getConnection();

            System.out.print("Enter Farmer ID: ");
            int farmerId = sc.nextInt();
            sc.nextLine();

            System.out.print("Enter Crop Name: ");
            String cropName = sc.nextLine();

            System.out.print("Enter Season: ");
            String season = sc.nextLine();

            System.out.print("Enter Sowing Date (YYYY-MM-DD): ");
            String sowingDate = sc.nextLine();

            System.out.print("Enter Harvest Date (YYYY-MM-DD): ");
            String harvestDate = sc.nextLine();

            System.out.print("Enter Land Area: ");
            double landArea = sc.nextDouble();
            sc.nextLine();

            String query = "INSERT INTO crop_plans "
                    + "(farmer_id, crop_name, season, sowing_date, "
                    + "harvest_date, land_area) "
                    + "VALUES (?, ?, ?, ?, ?, ?)";

            PreparedStatement ps = con.prepareStatement(query);

            ps.setInt(1, farmerId);
            ps.setString(2, cropName);
            ps.setString(3, season);
            ps.setDate(4, java.sql.Date.valueOf(sowingDate));
            ps.setDate(5, java.sql.Date.valueOf(harvestDate));
            ps.setDouble(6, landArea);

            int rows = ps.executeUpdate();

            if (rows > 0) {
                System.out.println("Crop Plan Added Successfully!");
            }

            ps.close();
            con.close();

        } catch (SQLException | IllegalArgumentException e) {
            System.out.println("Error: " + e.getMessage());
        }
    }

    // 2. VIEW CROP PLANS
    public void viewCropPlans() {

        try {
            Connection con = DBConnection.getConnection();

            String query = "SELECT * FROM crop_plans";

            PreparedStatement ps = con.prepareStatement(query);

            ResultSet rs = ps.executeQuery();

            System.out.println("\n----- CROP PLANS -----");

            while (rs.next()) {

                System.out.println("Plan ID: " + rs.getInt("plan_id"));
                System.out.println("Farmer ID: " + rs.getInt("farmer_id"));
                System.out.println("Crop Name: " + rs.getString("crop_name"));
                System.out.println("Season: " + rs.getString("season"));
                System.out.println("Sowing Date: " + rs.getDate("sowing_date"));
                System.out.println("Harvest Date: " + rs.getDate("harvest_date"));
                System.out.println("Land Area: " + rs.getDouble("land_area"));
                System.out.println("Status: " + rs.getString("status"));

                System.out.println("----------------------");
            }

            rs.close();
            ps.close();
            con.close();

        } catch (SQLException e) {
            System.out.println("Error: " + e.getMessage());
        }
    }

    // 3. UPDATE CROP PLAN
    public void updateCropPlan() {

        try {
            Connection con = DBConnection.getConnection();

            System.out.print("Enter Plan ID to Update: ");
            int planId = sc.nextInt();
            sc.nextLine();

            System.out.print("Enter New Crop Name: ");
            String cropName = sc.nextLine();

            System.out.print("Enter New Season: ");
            String season = sc.nextLine();

            System.out.print("Enter New Status: ");
            String status = sc.nextLine();

            String query = "UPDATE crop_plans "
                    + "SET crop_name = ?, season = ?, status = ? "
                    + "WHERE plan_id = ?";

            PreparedStatement ps = con.prepareStatement(query);

            ps.setString(1, cropName);
            ps.setString(2, season);
            ps.setString(3, status);
            ps.setInt(4, planId);

            int rows = ps.executeUpdate();

            if (rows > 0) {
                System.out.println("Crop Plan Updated Successfully!");
            } else {
                System.out.println("Crop Plan Not Found!");
            }

            ps.close();
            con.close();

        } catch (SQLException e) {
            System.out.println("Error: " + e.getMessage());
        }
    }

    // 4. DELETE CROP PLAN
    public void deleteCropPlan() {

        try {
            Connection con = DBConnection.getConnection();

            System.out.print("Enter Plan ID to Delete: ");
            int planId = sc.nextInt();

            String query = "DELETE FROM crop_plans WHERE plan_id = ?";

            PreparedStatement ps = con.prepareStatement(query);

            ps.setInt(1, planId);

            int rows = ps.executeUpdate();

            if (rows > 0) {
                System.out.println("Crop Plan Deleted Successfully!");
            } else {
                System.out.println("Crop Plan Not Found!");
            }

            ps.close();
            con.close();

        } catch (SQLException e) {
            System.out.println("Error: " + e.getMessage());
        }
    }
}

