
package model;

public class Crop {

    private String cropName;
    private String season;
    private String soilType;

    public Crop(String cropName, String season, String soilType) {
        this.cropName = cropName;
        this.season = season;
        this.soilType = soilType;
    }

    public String getCropName() {
        return cropName;
    }

    public String getSeason() {
        return season;
    }

    public String getSoilType() {
        return soilType;
    }
}

