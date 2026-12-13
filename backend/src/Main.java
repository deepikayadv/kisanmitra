
import java.util.Scanner;
import java.util.ArrayList;

import model.Farmer;

import dao.FarmerDAO;
import dao.CropAdvisoryDAO;
import dao.CropPlannerDAO;
import dao.CropCalendarDAO;

import collections.FarmActivityManager;
import filemanager.FarmerFileManager;

public class Main {

    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        FarmerDAO farmerDAO = new FarmerDAO();
        CropAdvisoryDAO cropDAO = new CropAdvisoryDAO(sc);
        CropPlannerDAO plannerDAO = new CropPlannerDAO(sc);
        CropCalendarDAO calendarDAO = new CropCalendarDAO(sc);
        FarmActivityManager farmManager = new FarmActivityManager();
        FarmerFileManager fileManager = new FarmerFileManager();

        int choice;

        do {

            System.out.println("\n================================");
            System.out.println("       WELCOME TO KISANMITRA");
            System.out.println("================================");

            System.out.println("1. Register Farmer");
            System.out.println("2. View Farmers");
            System.out.println("3. Crop Advisory");
            System.out.println("4. Crop Planner");
            System.out.println("5. Crop Calendar");
            System.out.println("6. Government Schemes");
            System.out.println("7. Farm Activity Management");
            System.out.println("8. Farmer File Management");
            System.out.println("9. Exit");

            System.out.print("\nEnter your choice: ");

            choice = sc.nextInt();
            sc.nextLine();

            switch (choice) {

                case 1:

                    System.out.print("Enter Farmer Name: ");
                    String name = sc.nextLine();

                    System.out.print("Enter Phone Number: ");
                    String phone = sc.nextLine();

                    System.out.print("Enter Location: ");
                    String location = sc.nextLine();

                    Farmer farmer = new Farmer(name, phone, location);

                    if (farmerDAO.registerFarmer(farmer)) {
                        System.out.println("Farmer registered successfully!");
                    } else {
                        System.out.println("Farmer registration failed!");
                    }

                    break;

                case 2:

                    farmerDAO.viewAllFarmers();
                    break;

                case 3:

                    cropDAO.getCropAdvice();
                    break;

                case 4:

                    int plannerChoice;

                    do {

                        System.out.println("\n===== CROP PLANNER =====");
                        System.out.println("1. Add Crop Plan");
                        System.out.println("2. View Crop Plans");
                        System.out.println("3. Update Crop Plan");
                        System.out.println("4. Delete Crop Plan");
                        System.out.println("5. Back to Main Menu");

                        System.out.print("Enter choice: ");
                        plannerChoice = sc.nextInt();
                        sc.nextLine();

                        switch (plannerChoice) {

                            case 1:
                                plannerDAO.addCropPlan();
                                break;

                            case 2:
                                plannerDAO.viewCropPlans();
                                break;

                            case 3:
                                plannerDAO.updateCropPlan();
                                break;

                            case 4:
                                plannerDAO.deleteCropPlan();
                                break;

                            case 5:
                                System.out.println("Returning to Main Menu...");
                                break;

                            default:
                                System.out.println("Invalid choice!");
                        }

                    } while (plannerChoice != 5);

                    break;

                case 5:

                    int calendarChoice;

                    do {

                        System.out.println("\n===== CROP CALENDAR =====");
                        System.out.println("1. Add Crop Activity");
                        System.out.println("2. View Crop Calendar");
                        System.out.println("3. Back to Main Menu");

                        System.out.print("Enter choice: ");
                        calendarChoice = sc.nextInt();
                        sc.nextLine();

                        switch (calendarChoice) {

                            case 1:
                                calendarDAO.addCropActivity();
                                break;

                            case 2:
                                calendarDAO.viewCropCalendar();
                                break;

                            case 3:
                                System.out.println("Returning to Main Menu...");
                                break;

                            default:
                                System.out.println("Invalid choice!");
                        }

                    } while (calendarChoice != 3);

                    break;

                case 6:

                    SchemeMenu.showMenu(sc);
                    break;

                case 7:

                    farmManager.manageActivities(sc);
                    break;

                case 8:

                    int fileChoice;

                    do {

                        System.out.println("\n===== FARMER FILE MANAGEMENT =====");
                        System.out.println("1. Save Farmer Records");
                        System.out.println("2. Load Farmer Records");
                        System.out.println("3. Back to Main Menu");

                        System.out.print("Enter choice: ");
                        fileChoice = sc.nextInt();
                        sc.nextLine();

                        switch (fileChoice) {

                            case 1:

                                ArrayList<Farmer> farmers =
                                        farmerDAO.getAllFarmers();

                                fileManager.saveFarmers(farmers);
                                break;

                            case 2:

                                ArrayList<Farmer> savedFarmers =
                                        fileManager.loadFarmers();

                                if (!savedFarmers.isEmpty()) {

                                    System.out.println("\n--- SAVED FARMER RECORDS ---");

                                    for (int i = 0; i < savedFarmers.size(); i++) {

                                        Farmer f = savedFarmers.get(i);

                                        System.out.println("Farmer ID: " + f.getFarmerId());
                                        System.out.println("Name: " + f.getName());
                                        System.out.println("Phone: " + f.getPhone());
                                        System.out.println("Location: " + f.getLocation());
                                        System.out.println("--------------------------");
                                    }
                                }

                                break;

                            case 3:
                                System.out.println("Returning to Main Menu...");
                                break;

                            default:
                                System.out.println("Invalid choice!");
                        }

                    } while (fileChoice != 3);

                    break;

                case 9:

                    System.out.println("Thank you for using KisanMitra!");
                    break;

                default:

                    System.out.println("Invalid choice!");
            }

        } while (choice != 9);

        sc.close();
    }
}


