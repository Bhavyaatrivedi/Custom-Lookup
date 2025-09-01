public with sharing class LookupController {
    @AuraEnabled(cacheable=true)
    public static List<SObject> getObjectInfo(String search, String objectName) {
        try {
            List<SObject> objectList = new List<SObject>();

            if (String.isBlank(search)) {
                return objectList;
            } else {
                String key = '%' + search + '%';

                String query = 'SELECT Id, Name FROM ' + objectName +
                               ' WHERE Name LIKE :key ORDER BY Name LIMIT 5';

                objectList = Database.query(query, AccessLevel.USER_MODE);
                return objectList;
            }
        } catch (Exception e) {
            throw new AuraHandledException(e.getMessage());
        }
    }
}