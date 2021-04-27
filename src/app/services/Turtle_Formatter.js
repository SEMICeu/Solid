/**************************************************************************
 * @author PwC IT Services
 * @Description : Turtle Formatter class for SOLID Project
 * ========================================================================
 * @History
 * ------------------------------------------------------------------------
 * VERSION    AUTHOR                   DATE        DETAIL
     1.0   Rajind Pamoda            04/20/2021   Initial implementation
 **************************************************************************/

export default class Turtle_Formatter {
    // This function inputs a xml string and return a JSON formated value
    // containing the xml variable values.
    generate_doc(xml) {
        let file_content = this.xml_to_json(xml);
        let mod_content = {};
        // For each parent element
        for (let key in file_content["elements"][0]["elements"]) {
            try {
                let content = file_content["elements"][0]["elements"][key];
                let heading = content.attributes["rdf:about"].split("/")
                // Getting the key field of the parent
                let mod_key = this.get_mod_key(heading);
                mod_content[mod_key] = this.generate_mod_content(mod_key, content.attributes["rdf:about"])
                // For each element of the parent element
                for (let sub_key in content.elements) {
                    try {
                        let sub_content = content.elements[sub_key];
                        let sub_mod_content = []
                        sub_mod_content.content = []
                        if (this.is_parse_type(sub_content)) {
                            if (!mod_content[mod_key]["tree"]) {
                                mod_content[mod_key]["tree"] = {}
                            }
                            let item_name = sub_content.name.split(":");
                            let identifier = this.toCapitalizedWords(item_name[item_name.length - 1])
                            mod_content[mod_key]["tree"][identifier] = []
                            // For each child element
                            for (let child_key in sub_content.elements[0].elements) {
                                let child = sub_content.elements[0].elements[child_key];
                                let child_mod = this.generate_parse_elements(child);
                                mod_content[mod_key]["tree"][identifier].push(child_mod)
                            }
                        } else if (sub_content.attributes && sub_content.attributes["rdf:datatype"]) {
                                mod_content[mod_key]["content"].push(this.generate_datatype_elements(sub_content))
                        } else if (sub_content.attributes && sub_content.attributes["rdf:resource"]) {
                                mod_content[mod_key]["content"].push(this.generate_resource_elements(sub_content))
                        } else {
                            mod_content[mod_key]["content"].push(this.generate_other_elements(sub_content))
                        }

                    } catch(e){
                        console.error(e)
                    }
                }

            } catch(e){
                console.error(e)
            }
        }
        return mod_content;
    }

    // This function convert xml string to JSON
    xml_to_json(xml){
        let convert = require('xml-js');
        return JSON.parse(convert.xml2json(xml, { compact: false, spaces: 4 }));
    }

    // This function return the data type from a schema formated URL
    get_data_type(url) {
        let url_array = url.split("#")
        return url_array[url_array.length - 1]
    }

    // This function return the main title of each element
    get_mod_key(txt) {
        return (txt[txt.length - 1] === "card#me") ? "Profile" : txt[txt.length - 1]
    }

    // This function create the structure for each element
    generate_mod_content(mod_key, href){
        let response = {}
        response["href"] = href;
        response["content"] = [];
        response["name"] = mod_key;

        return response;
    }

    // This function check if the sub content is a Resource
    is_parse_type(sub_content){
        return (sub_content.attributes &&
            sub_content.attributes["rdf:parseType"] &&
            sub_content.attributes["rdf:parseType"] === "Resource")
    }

    // This function handles parse typed elements
    generate_parse_elements(child){        
        let child_mod = {};
        let child_name = child.name.split(":");
        child_mod.name = this.toCapitalizedWords(child_name[child_name.length - 1]);
        if (child.attributes &&
            child.attributes["rdf:resource"]) {
            let child_value = child.attributes["rdf:resource"].split("/");
            child_mod.value = child_value[child_value.length - 1];
            child_mod.href = child.attributes["rdf:resource"];
        } else {
            child_mod.value = child.elements[0][child.elements[0].type];
        }
        return child_mod;
    }

    // This function handles main data-type elements
    generate_datatype_elements(sub_content){
        let child_mod = {};
        let child_name;
        switch (this.get_data_type(sub_content.attributes["rdf:datatype"])) {
            case "langString":
                child_name = sub_content.name.split(":")
                child_mod.name = this.toCapitalizedWords(child_name[child_name.length - 1]);
                child_mod.value = sub_content.elements[0][sub_content.elements[0].type];
                break;
            case "date":
                child_name = sub_content.name.split(":")
                child_mod.name = this.toCapitalizedWords(child_name[child_name.length - 1]);
                child_mod.value = sub_content.elements[0][sub_content.elements[0].type];
                break;
            default:
               // do nothing
        }
        return child_mod;
    }

    // This function handles resource elements
    generate_resource_elements(sub_content){
        let child_mod = {};
        let child_name = sub_content.name.split(":")
        child_mod.name = this.toCapitalizedWords(child_name[child_name.length - 1]);
        let child_value = sub_content.attributes["rdf:resource"].split("/");
        child_mod.value = child_value[child_value.length - 1];
        child_mod.href = sub_content.attributes["rdf:resource"];
        return child_mod;
    }

    // This function handles Resource elements
    generate_other_elements(sub_content){
        let child_mod = {};
        let child_name = sub_content.name.split(":")
        child_mod.name = this.toCapitalizedWords(child_name[child_name.length - 1]);
        child_mod.value = sub_content.elements[0][sub_content.elements[0].type];
        return child_mod;
    }

    // This function create a camelStyled word to a Normal Style wrod
    toCapitalizedWords(name) {
        var words = name.match(/[A-Za-z][a-z]*/g) || [];    
        return words.map(this.capitalize).join(" ");
    }
    
    // This function makes the first letter a upper case letter
    capitalize(word) {
        return word.charAt(0).toUpperCase() + word.substring(1);
    }
}