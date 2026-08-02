import Handlebars from "handlebars";
import template from './template.hbs';
import { products } from "../data.js";

let box = document.querySelector('.box');

box.insertAdjacentHTML('beforeend', template(products));