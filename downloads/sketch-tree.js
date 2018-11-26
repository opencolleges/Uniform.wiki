var type = ["properties", "components", "layout"],
    propertyName = ["box-shadow", "border", "outline", "background"],
    componentName = ["avatar", "badge", "button", "divider", "layer", "icon", "input", "palette", "typography"],
    componentExtension = [".S", ".M", ".L", ".compact", ".primary", ".secondary", ".default", ".error", ".success", ".disabled", ".reversed"],
    layoutName = ["footer", "main", "nav"],
    layoutExtension = [],
    interaction = [":static", ":hover", ":active", ":focus", ":visited"],
    context = ["global", "small", "medium", "large"];

console.log(type[1] + "/" + componentName[0] + "/" + componentExtension[0] + "/" + componentExtension[6] + "/" + interaction[0] + "/" + context[0]);
// components/avatar/.S/.default/:static/global

console.log(type[1] + "/" + componentName[2] + "/" + componentExtension[1] + "/" + componentExtension[4] + "/" + componentExtension[6] + "/" + interaction[0] + "/" + context[1]);
// components/button/.M/.primary/.default/:static/small