import { LightningElement } from 'lwc';

export default class UserInfoForm extends LightningElement {
    name = '';
    surname = '';
    favoriteColor = '';
    submitted = false;

    handleChange(event) {
        const field = event.target.name;
        this[field] = event.target.value;
    }

    handleSubmit() {
        this.submitted = true;
    }
}
 