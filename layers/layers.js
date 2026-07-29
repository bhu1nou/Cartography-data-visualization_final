ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:32645").setExtent([320639.431049, 3065955.093652, 391948.870669, 3115737.155273]);
var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_WardBoundry_1 = new ol.format.GeoJSON();
var features_WardBoundry_1 = format_WardBoundry_1.readFeatures(json_WardBoundry_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32645'});
var jsonSource_WardBoundry_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_WardBoundry_1.addFeatures(features_WardBoundry_1);
var lyr_WardBoundry_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_WardBoundry_1, 
                style: style_WardBoundry_1,
                popuplayertitle: 'Ward Boundry',
                interactive: true,
                title: '<img src="styles/legend/WardBoundry_1.png" /> Ward Boundry'
            });
var format_PopulationDensityMap_2 = new ol.format.GeoJSON();
var features_PopulationDensityMap_2 = format_PopulationDensityMap_2.readFeatures(json_PopulationDensityMap_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32645'});
var jsonSource_PopulationDensityMap_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PopulationDensityMap_2.addFeatures(features_PopulationDensityMap_2);
var lyr_PopulationDensityMap_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PopulationDensityMap_2, 
                style: style_PopulationDensityMap_2,
                popuplayertitle: 'Population Density Map',
                interactive: true,
    title: 'Population Density Map<br />\
    <img src="styles/legend/PopulationDensityMap_2_0.png" /> 0 - 1357<br />\
    <img src="styles/legend/PopulationDensityMap_2_1.png" /> 1357 - 2210<br />\
    <img src="styles/legend/PopulationDensityMap_2_2.png" /> 2210 - 2488<br />\
    <img src="styles/legend/PopulationDensityMap_2_3.png" /> 2488 - 3050<br />\
    <img src="styles/legend/PopulationDensityMap_2_4.png" /> 3050 - 3640<br />' });
var format_Distribution1dot_100Population_3 = new ol.format.GeoJSON();
var features_Distribution1dot_100Population_3 = format_Distribution1dot_100Population_3.readFeatures(json_Distribution1dot_100Population_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32645'});
var jsonSource_Distribution1dot_100Population_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Distribution1dot_100Population_3.addFeatures(features_Distribution1dot_100Population_3);
var lyr_Distribution1dot_100Population_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Distribution1dot_100Population_3, 
                style: style_Distribution1dot_100Population_3,
                popuplayertitle: 'Distribution 1dot_100Population',
                interactive: false,
                title: '<img src="styles/legend/Distribution1dot_100Population_3.png" /> Distribution 1dot_100Population'
            });
var format_Panch_thangpal_gapacopy_4 = new ol.format.GeoJSON();
var features_Panch_thangpal_gapacopy_4 = format_Panch_thangpal_gapacopy_4.readFeatures(json_Panch_thangpal_gapacopy_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32645'});
var jsonSource_Panch_thangpal_gapacopy_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Panch_thangpal_gapacopy_4.addFeatures(features_Panch_thangpal_gapacopy_4);
var lyr_Panch_thangpal_gapacopy_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Panch_thangpal_gapacopy_4, 
                style: style_Panch_thangpal_gapacopy_4,
                popuplayertitle: 'Panch_thangpal_gapa copy',
                interactive: false,
                title: 'Panch_thangpal_gapa copy'
            });
var format_MunicipalBoundry_5 = new ol.format.GeoJSON();
var features_MunicipalBoundry_5 = format_MunicipalBoundry_5.readFeatures(json_MunicipalBoundry_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32645'});
var jsonSource_MunicipalBoundry_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MunicipalBoundry_5.addFeatures(features_MunicipalBoundry_5);
var lyr_MunicipalBoundry_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MunicipalBoundry_5, 
                style: style_MunicipalBoundry_5,
                popuplayertitle: 'Municipal Boundry',
                interactive: false,
                title: '<img src="styles/legend/MunicipalBoundry_5.png" /> Municipal Boundry'
            });

lyr_OSMStandard_0.setVisible(true);lyr_WardBoundry_1.setVisible(true);lyr_PopulationDensityMap_2.setVisible(false);lyr_Distribution1dot_100Population_3.setVisible(true);lyr_Panch_thangpal_gapacopy_4.setVisible(true);lyr_MunicipalBoundry_5.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_WardBoundry_1,lyr_PopulationDensityMap_2,lyr_Distribution1dot_100Population_3,lyr_Panch_thangpal_gapacopy_4,lyr_MunicipalBoundry_5];
lyr_WardBoundry_1.set('fieldAliases', {'Province': 'Province', 'DCODE': 'DCODE', 'DISTRICT': 'DISTRICT', 'DAN': 'DAN', 'DAS': 'DAS', 'GaPa_NaPa': 'GaPa_NaPa', 'Type_GN': 'Type_GN', 'GN_CODE': 'GN_CODE', 'NEW_WARD_N': 'Ward Number', 'DDGNWW': 'DDGNWW', 'CENTER': 'CENTER', 'STATE_CODE': 'STATE_CODE', 'DDGN': 'DDGN', 'Area_SQKM': 'Area_SQKM', 'Shape_Area': 'Shape_Area', });
lyr_PopulationDensityMap_2.set('fieldAliases', {'NEW_WARD_N': 'Ward Number', 'Area_SQKM': 'Area', 'Shape_Area': 'Shape_Area', 'Sex_Ratio': 'Sex_Ratio', 'Literacy': 'Literacy', 'Mar_A_M': 'Mar_A_M', 'Mar\_A_F': 'Mar\_A_F', 'Male': 'Male Population', 'Female': 'Female Population', 'Total': 'Total Population', 'Density': 'Population Density', 'Category': 'Category', 'Elev_Ele1': 'Elevation', 'Total_popn': 'Total Population', });
lyr_Distribution1dot_100Population_3.set('fieldAliases', {'rand_point': 'rand_point', 'NEW_WARD_N': 'NEW_WARD_N', 'Area_SQKM': 'Area_SQKM', 'Shape_Area': 'Shape_Area', 'Sex_Ratio': 'Sex_Ratio', 'Literacy': 'Literacy', 'Mar_A_M': 'Mar_A_M', 'Mar\_A_F': 'Mar\_A_F', 'Male': 'Male', 'Female': 'Female', 'Total': 'Total', 'Density': 'Density', 'Category': 'Category', 'Elev_Ele1': 'Elev_Ele1', 'Total_Popn': 'Total_Popn', });
lyr_Panch_thangpal_gapacopy_4.set('fieldAliases', {'STATE_CODE': 'STATE_CODE', 'DISTRICT': 'DISTRICT', 'GaPa_NaPa': 'GaPa_NaPa', 'Type_GN': 'Type_GN', 'Province': 'Province', 'GapaNapaNe': 'GapaNapaNe', 'Municipal': 'Municipal', });
lyr_MunicipalBoundry_5.set('fieldAliases', {'STATE_CODE': 'STATE_CODE', 'DISTRICT': 'DISTRICT', 'GaPa_NaPa': 'GaPa_NaPa', 'Type_GN': 'Type_GN', 'Province': 'Province', 'GapaNapaNe': 'GapaNapaNe', 'Municipal': 'Municipal', });
lyr_WardBoundry_1.set('fieldImages', {'Province': 'Hidden', 'DCODE': 'Hidden', 'DISTRICT': 'Hidden', 'DAN': 'Hidden', 'DAS': 'Hidden', 'GaPa_NaPa': 'Hidden', 'Type_GN': 'Hidden', 'GN_CODE': 'Hidden', 'NEW_WARD_N': 'TextEdit', 'DDGNWW': 'Hidden', 'CENTER': 'Hidden', 'STATE_CODE': 'Hidden', 'DDGN': 'Hidden', 'Area_SQKM': 'Hidden', 'Shape_Area': 'Hidden', });
lyr_PopulationDensityMap_2.set('fieldImages', {'NEW_WARD_N': 'TextEdit', 'Area_SQKM': 'TextEdit', 'Shape_Area': 'Hidden', 'Sex_Ratio': 'TextEdit', 'Literacy': 'TextEdit', 'Mar_A_M': 'Hidden', 'Mar\_A_F': 'Hidden', 'Male': 'TextEdit', 'Female': 'TextEdit', 'Total': 'Hidden', 'Density': 'TextEdit', 'Category': 'Hidden', 'Elev_Ele1': 'TextEdit', 'Total_popn': 'Range', });
lyr_Distribution1dot_100Population_3.set('fieldImages', {'rand_point': 'TextEdit', 'NEW_WARD_N': 'TextEdit', 'Area_SQKM': 'TextEdit', 'Shape_Area': 'TextEdit', 'Sex_Ratio': 'TextEdit', 'Literacy': 'TextEdit', 'Mar_A_M': 'TextEdit', 'Mar\_A_F': 'TextEdit', 'Male': 'TextEdit', 'Female': 'TextEdit', 'Total': 'TextEdit', 'Density': 'TextEdit', 'Category': 'TextEdit', 'Elev_Ele1': 'TextEdit', 'Total_Popn': 'TextEdit', });
lyr_Panch_thangpal_gapacopy_4.set('fieldImages', {'STATE_CODE': 'TextEdit', 'DISTRICT': 'TextEdit', 'GaPa_NaPa': 'TextEdit', 'Type_GN': 'TextEdit', 'Province': 'TextEdit', 'GapaNapaNe': 'TextEdit', 'Municipal': 'TextEdit', });
lyr_MunicipalBoundry_5.set('fieldImages', {'STATE_CODE': 'TextEdit', 'DISTRICT': 'TextEdit', 'GaPa_NaPa': 'TextEdit', 'Type_GN': 'TextEdit', 'Province': 'TextEdit', 'GapaNapaNe': 'TextEdit', 'Municipal': 'TextEdit', });
lyr_WardBoundry_1.set('fieldLabels', {'NEW_WARD_N': 'no label', });
lyr_PopulationDensityMap_2.set('fieldLabels', {'NEW_WARD_N': 'inline label - visible with data', 'Area_SQKM': 'inline label - visible with data', 'Sex_Ratio': 'inline label - visible with data', 'Literacy': 'inline label - visible with data', 'Male': 'inline label - visible with data', 'Female': 'inline label - visible with data', 'Density': 'inline label - visible with data', 'Elev_Ele1': 'inline label - visible with data', 'Total_popn': 'inline label - visible with data', });
lyr_Distribution1dot_100Population_3.set('fieldLabels', {'rand_point': 'no label', 'NEW_WARD_N': 'no label', 'Area_SQKM': 'no label', 'Shape_Area': 'no label', 'Sex_Ratio': 'no label', 'Literacy': 'no label', 'Mar_A_M': 'no label', 'Mar\_A_F': 'no label', 'Male': 'no label', 'Female': 'no label', 'Total': 'no label', 'Density': 'no label', 'Category': 'no label', 'Elev_Ele1': 'no label', 'Total_Popn': 'no label', });
lyr_Panch_thangpal_gapacopy_4.set('fieldLabels', {'STATE_CODE': 'no label', 'DISTRICT': 'no label', 'GaPa_NaPa': 'no label', 'Type_GN': 'no label', 'Province': 'no label', 'GapaNapaNe': 'no label', 'Municipal': 'no label', });
lyr_MunicipalBoundry_5.set('fieldLabels', {'STATE_CODE': 'no label', 'DISTRICT': 'no label', 'GaPa_NaPa': 'no label', 'Type_GN': 'no label', 'Province': 'no label', 'GapaNapaNe': 'no label', 'Municipal': 'no label', });
lyr_MunicipalBoundry_5.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});