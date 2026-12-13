
package model;

public class Scheme {

    private int schemeId;
    private String schemeName;
    private String description;
    private String benefits;
    private String eligibility;

    // Constructor
    public Scheme(int schemeId, String schemeName,
                  String description, String benefits,
                  String eligibility) {

        this.schemeId = schemeId;
        this.schemeName = schemeName;
        this.description = description;
        this.benefits = benefits;
        this.eligibility = eligibility;
    }

    // Getters
    public int getSchemeId() {
        return schemeId;
    }

    public String getSchemeName() {
        return schemeName;
    }

    public String getDescription() {
        return description;
    }

    public String getBenefits() {
        return benefits;
    }

    public String getEligibility() {
        return eligibility;
    }

    // Setters
    public void setSchemeId(int schemeId) {
        this.schemeId = schemeId;
    }

    public void setSchemeName(String schemeName) {
        this.schemeName = schemeName;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public void setBenefits(String benefits) {
        this.benefits = benefits;
    }

    public void setEligibility(String eligibility) {
        this.eligibility = eligibility;
    }
}

