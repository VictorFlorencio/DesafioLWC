import { LightningElement, wire, track } from 'lwc';
import { NavigationMixin } from 'lightning/navigation';
import getOpportunities from '@salesforce/apex/OpportunityController.getOpportunities';

const COLUMNS = [
    { label: 'Name', fieldName: 'Name', type: 'text' },
    { label: 'Stage', fieldName: 'StageName', type: 'text' },
    { label: 'Amount', fieldName: 'Amount', type: 'currency' },
    { label: 'Close Date', fieldName: 'CloseDate', type: 'date' },
    { label: 'Account', fieldName: 'AccountName', type: 'text' },
    {
        type: 'button',
        typeAttributes: {
            label: 'Ver Detalhes',
            name: 'view_details',
            title: 'Ver Detalhes',
            variant: 'brand'
        }
    }
];


export default class OpportunityManager extends NavigationMixin(LightningElement) {
    @track accountName = '';
    opportunities;
    error;
    columns = COLUMNS;

    @wire(getOpportunities, { accountName: '$accountName' })
    wiredOpportunities({ data, error }) {
        if (data) {
            this.opportunities = data.map(opp => ({
                ...opp,
                AccountName: opp.Account ? opp.Account.Name : ''
            }));
            this.error = undefined;
        } else if (error) {
            this.error = error.body.message;
            this.opportunities = undefined;
        }
    }

    handleFilterChange(event) {
        this.accountName = event.target.value;
    }

    // Evento de ação da tabela
    handleRowAction(event) {
        const actionName = event.detail.action.name;
        const row = event.detail.row;

        if (actionName === 'view_details') {
            this[NavigationMixin.Navigate]({
                type: 'standard__recordPage',
                attributes: {
                    recordId: row.Id,
                    objectApiName: 'Opportunity',
                    actionName: 'view'
                }
            });
        }
    }
}