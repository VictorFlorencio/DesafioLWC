public with sharing class OpportunityController {
    @AuraEnabled(cacheable=true)
    public static List<Opportunity> getOpportunities(String accountName) {
        String search = '%' + accountName + '%';
        return [
            SELECT Id, Name, StageName, Amount, CloseDate, Account.Name
            FROM Opportunity
            WHERE Account.Name LIKE :search
            ORDER BY CloseDate ASC
            LIMIT 50
        ];
    }
}