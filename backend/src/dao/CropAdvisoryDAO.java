
package dao;

import model.Crop;
import java.util.ArrayList;
import java.util.Scanner;

public class CropAdvisoryDAO {

    private Scanner sc;

    // Constructor
    public CropAdvisoryDAO(Scanner sc) {
        this.sc = sc;
    }

    // Method to provide crop recommendations
    public void getCropAdvice() {

        // Creating ArrayList
        ArrayList<Crop> crops = new ArrayList<>();

        // Adding crop information

        crops.add(new Crop("Wheat", "Rabi", "Loamy"));
        crops.add(new Crop("Mustard", "Rabi", "Sandy"));
        crops.add(new Crop("Peas", "Rabi", "Loamy"));

        crops.add(new Crop("Rice", "Kharif", "Clay"));
        crops.add(new Crop("Maize", "Kharif", "Loamy"));
        crops.add(new Crop("Cotton", "Kharif", "Sandy"));

        crops.add(new Crop("Watermelon", "Zaid", "Sandy"));
        crops.add(new Crop("Cucumber", "Zaid", "Loamy"));

        // Taking input from farmer

        System.out.println("\n================================");
        System.out.println("          CROP ADVISORY");
        System.out.println("================================");

        System.out.print("Enter Season (Rabi/Kharif/Zaid): ");
        String season = sc.nextLine();

        System.out.print("Enter Soil Type (Loamy/Sandy/Clay): ");
        String soilType = sc.nextLine();

        boolean found = false;

        System.out.println("\nRecommended Crops:");

        // Checking suitable crops

        for (int i = 0; i < crops.size(); i++) {

            Crop c = crops.get(i);

            if (c.getSeason().equalsIgnoreCase(season)
                    && c.getSoilType().equalsIgnoreCase(soilType)) {

                System.out.println("- " + c.getCropName());

                found = true;
            }
        }

        // If no crop is found

        if (found == false) {

            System.out.println("No suitable crops found for these conditions.");
        }
    }
}


