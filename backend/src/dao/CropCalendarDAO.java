
package dao;

import java.io.FileWriter;
import java.io.FileReader;
import java.io.BufferedReader;
import java.io.IOException;
import java.util.Scanner;

public class CropCalendarDAO {

    private Scanner sc;
    private String fileName = "crop_calendar.txt";

    // Constructor
    public CropCalendarDAO(Scanner sc) {
        this.sc = sc;
    }

    // 1. Add crop activity
    public void addCropActivity() {

        try {

            FileWriter fw = new FileWriter(fileName, true);

            System.out.print("Enter Crop Name: ");
            String crop = sc.nextLine();

            System.out.print("Enter Activity (Sowing/Harvesting): ");
            String activity = sc.nextLine();

            System.out.print("Enter Month: ");
            String month = sc.nextLine();

            fw.write(crop + "," + activity + "," + month + "\n");

            fw.close();

            System.out.println("Crop activity added successfully!");

        } catch (IOException e) {

            System.out.println("Error: " + e.getMessage());
        }
    }

    // 2. View crop calendar
    public void viewCropCalendar() {

        try {

            BufferedReader br = new BufferedReader(
                new FileReader(fileName)
            );

            String line;

            System.out.println("\n===== CROP CALENDAR =====");

            while ((line = br.readLine()) != null) {

                String[] details = line.split(",");

                System.out.println("Crop: " + details[0]);
                System.out.println("Activity: " + details[1]);
                System.out.println("Month: " + details[2]);

                System.out.println("----------------------");
            }

            br.close();

        } catch (IOException e) {

            System.out.println("Calendar file not found. Add an activity first.");
        }
    }
}

