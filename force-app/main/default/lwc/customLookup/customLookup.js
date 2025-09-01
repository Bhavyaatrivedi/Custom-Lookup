import { LightningElement , wire, api, track} from 'lwc';
const DELAY = 300
import getObjectInfo from '@salesforce/apex/LookupController.getObjectInfo';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';

export default class CustomLookup extends LightningElement {
    searchKey;
    @api objectName = "Account";
    @api label = "Account";
    @api placeholder = "Search Account";
    hasRecords;
    @track result = [];
    delayTimeOut;
    selectedRecords = [];


    @wire(getObjectInfo, {search: "$searchKey", objectName: "$objectName"})
    getInfo({data, error}){
        if(data){
            this.hasRecords = data.length > 0 ?  true : false; 
            this.result = data;
            console.log(data, "data");
            
        }
        else{
            console.log(error, "ërror");
            
        }
    }

    handleChange(event){
        clearTimeout(this.delayTimeOut);
        let value = event.target.value;
        this.delayTimeOut = setTimeout(() => {
            this.searchKey = value;
        }, DELAY);
    }

    clickHandler(event){
        let recId = event.target.getAttribute("data-recid");
        console.log(recId, "recId");

        if(this.validateDuplicates(recId)){
            //pill format code
            let selectedRecord = this.result.find((currItem) => currItem.Id === recId);

            let pill = {
                type: ïcon,
                label: selectedRecord.Name,
                name: recId,
                iconName: this.iconName,
                alternativeText: selectedRecord.Name
            }

            this.selectedRecords = [...this.selectedRecords, pill];
        }
      
    }

    get showPill(){
        console.log(this.selectedRecords, "this.selectedRecords");
        
        return this.selectedRecords.lenght > 0 ? true : false;
    }

    removePillContainer(event){
        let pillIndex = event.target.index;
        this.selectedRecords.splice(pillIndex, 1);
    }

    validateDuplicates(recId){
        let isValid = true;
        let alreadySel = this.selectedRecords.find((currItem) => currItem.name === recId);

        if(alreadySel){
            isValid= false;
            this.dispatchEvent(new ShowToastEvent({
                title: "Error!",
                message: "Item already selected",
                variant: "error"
            }));
        }
        else{
            isValid = true;
        }

        return isValid;
    }
}