var wms_layers = [];


        var lyr_GoogleRoad_0 = new ol.layer.Tile({
            'title': 'Google Road',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}'
            })
        });

        var lyr_GoogleHybrid_1 = new ol.layer.Tile({
            'title': 'Google Hybrid',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_TerraIndigena_2 = new ol.format.GeoJSON();
var features_TerraIndigena_2 = format_TerraIndigena_2.readFeatures(json_TerraIndigena_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TerraIndigena_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TerraIndigena_2.addFeatures(features_TerraIndigena_2);
var lyr_TerraIndigena_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TerraIndigena_2, 
                style: style_TerraIndigena_2,
                popuplayertitle: 'Terra Indigena',
                interactive: true,
                title: '<img src="styles/legend/TerraIndigena_2.png" /> Terra Indigena'
            });
var format_UnidadedeConservao_3 = new ol.format.GeoJSON();
var features_UnidadedeConservao_3 = format_UnidadedeConservao_3.readFeatures(json_UnidadedeConservao_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_UnidadedeConservao_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_UnidadedeConservao_3.addFeatures(features_UnidadedeConservao_3);
var lyr_UnidadedeConservao_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_UnidadedeConservao_3, 
                style: style_UnidadedeConservao_3,
                popuplayertitle: 'Unidade de Conservação',
                interactive: true,
    title: 'Unidade de Conservação<br />\
    <img src="styles/legend/UnidadedeConservao_3_0.png" /> Área de Proteção Ambiental<br />\
    <img src="styles/legend/UnidadedeConservao_3_1.png" /> Área de Relevante Interesse Ecológico<br />\
    <img src="styles/legend/UnidadedeConservao_3_2.png" /> Floresta Estadual<br />\
    <img src="styles/legend/UnidadedeConservao_3_3.png" /> Floresta Nacional<br />\
    <img src="styles/legend/UnidadedeConservao_3_4.png" /> Parque Ecológico<br />\
    <img src="styles/legend/UnidadedeConservao_3_5.png" /> Parque Estadual<br />\
    <img src="styles/legend/UnidadedeConservao_3_6.png" /> Parque Nacional<br />\
    <img src="styles/legend/UnidadedeConservao_3_7.png" /> Reserva Particular do Patrimônio Natural<br />' });
var format_Fogo2020_4 = new ol.format.GeoJSON();
var features_Fogo2020_4 = format_Fogo2020_4.readFeatures(json_Fogo2020_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Fogo2020_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Fogo2020_4.addFeatures(features_Fogo2020_4);
var lyr_Fogo2020_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Fogo2020_4, 
                style: style_Fogo2020_4,
                popuplayertitle: 'Fogo 2020',
                interactive: true,
                title: '<img src="styles/legend/Fogo2020_4.png" /> Fogo 2020'
            });
var format_Fogo2021_5 = new ol.format.GeoJSON();
var features_Fogo2021_5 = format_Fogo2021_5.readFeatures(json_Fogo2021_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Fogo2021_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Fogo2021_5.addFeatures(features_Fogo2021_5);
var lyr_Fogo2021_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Fogo2021_5, 
                style: style_Fogo2021_5,
                popuplayertitle: 'Fogo 2021',
                interactive: true,
                title: '<img src="styles/legend/Fogo2021_5.png" /> Fogo 2021'
            });
var format_Fogo2022_6 = new ol.format.GeoJSON();
var features_Fogo2022_6 = format_Fogo2022_6.readFeatures(json_Fogo2022_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Fogo2022_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Fogo2022_6.addFeatures(features_Fogo2022_6);
var lyr_Fogo2022_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Fogo2022_6, 
                style: style_Fogo2022_6,
                popuplayertitle: 'Fogo 2022',
                interactive: true,
                title: '<img src="styles/legend/Fogo2022_6.png" /> Fogo 2022'
            });
var format_Fogo2023_7 = new ol.format.GeoJSON();
var features_Fogo2023_7 = format_Fogo2023_7.readFeatures(json_Fogo2023_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Fogo2023_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Fogo2023_7.addFeatures(features_Fogo2023_7);
var lyr_Fogo2023_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Fogo2023_7, 
                style: style_Fogo2023_7,
                popuplayertitle: 'Fogo 2023',
                interactive: true,
                title: '<img src="styles/legend/Fogo2023_7.png" /> Fogo 2023'
            });
var format_Fogo2024_8 = new ol.format.GeoJSON();
var features_Fogo2024_8 = format_Fogo2024_8.readFeatures(json_Fogo2024_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Fogo2024_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Fogo2024_8.addFeatures(features_Fogo2024_8);
var lyr_Fogo2024_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Fogo2024_8, 
                style: style_Fogo2024_8,
                popuplayertitle: 'Fogo 2024',
                interactive: true,
                title: '<img src="styles/legend/Fogo2024_8.png" /> Fogo 2024'
            });
var format_LimiteMunicipal_9 = new ol.format.GeoJSON();
var features_LimiteMunicipal_9 = format_LimiteMunicipal_9.readFeatures(json_LimiteMunicipal_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LimiteMunicipal_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LimiteMunicipal_9.addFeatures(features_LimiteMunicipal_9);
var lyr_LimiteMunicipal_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LimiteMunicipal_9, 
                style: style_LimiteMunicipal_9,
                popuplayertitle: 'Limite Municipal',
                interactive: true,
                title: '<img src="styles/legend/LimiteMunicipal_9.png" /> Limite Municipal'
            });

lyr_GoogleRoad_0.setVisible(true);lyr_GoogleHybrid_1.setVisible(true);lyr_TerraIndigena_2.setVisible(true);lyr_UnidadedeConservao_3.setVisible(true);lyr_Fogo2020_4.setVisible(true);lyr_Fogo2021_5.setVisible(true);lyr_Fogo2022_6.setVisible(true);lyr_Fogo2023_7.setVisible(true);lyr_Fogo2024_8.setVisible(true);lyr_LimiteMunicipal_9.setVisible(true);
var layersList = [lyr_GoogleRoad_0,lyr_GoogleHybrid_1,lyr_TerraIndigena_2,lyr_UnidadedeConservao_3,lyr_Fogo2020_4,lyr_Fogo2021_5,lyr_Fogo2022_6,lyr_Fogo2023_7,lyr_Fogo2024_8,lyr_LimiteMunicipal_9];
lyr_TerraIndigena_2.set('fieldAliases', {'PERIMETER': 'PERIMETER', 'INDI_': 'INDI_', 'INDI_ID': 'INDI_ID', 'BANCO_POPU': 'BANCO_POPU', 'IDENTIFICA': 'IDENTIFICA', 'PORT__DECL': 'PORT__DECL', 'DEMARCADA': 'DEMARCADA', 'REG__CRI': 'REG__CRI', 'REG__SPU': 'REG__SPU', 'TERRA_IND': 'TERRA_IND', 'GRUPO': 'GRUPO', 'HOMOLOGADA': 'HOMOLOGADA', 'SITATUAL': 'SITATUAL', 'COD_INDI': 'COD_INDI', 'CRITICA': 'CRITICA', 'COD': 'COD', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_UnidadedeConservao_3.set('fieldAliases', {'BIOMA': 'BIOMA', 'NOME_UC': 'NOME_UC', 'UF': 'UF', 'JURISDICAO': 'JURISDICAO', 'TIPO_UC': 'TIPO_UC', 'CATEGORIA': 'CATEGORIA', 'SIGLA_CAT': 'SIGLA_CAT', 'OBS': 'OBS', 'OBS2': 'OBS2', 'OBS3': 'OBS3', 'MUNICIPIO': 'MUNICIPIO', 'HECTARES': 'HECTARES', 'AREA': 'AREA', 'LEN': 'LEN', 'Shape_Leng': 'Shape_Leng', 'Shape_Le_1': 'Shape_Le_1', 'Shape_Area': 'Shape_Area', });
lyr_Fogo2020_4.set('fieldAliases', {'DN': 'DN', });
lyr_Fogo2021_5.set('fieldAliases', {'DN': 'DN', });
lyr_Fogo2022_6.set('fieldAliases', {'DN': 'DN', });
lyr_Fogo2023_7.set('fieldAliases', {'DN': 'DN', });
lyr_Fogo2024_8.set('fieldAliases', {'DN': 'DN', });
lyr_LimiteMunicipal_9.set('fieldAliases', {'CD_MUN': 'CD_MUN', 'NM_MUN': 'NM_MUN', 'SIGLA': 'SIGLA', 'AREA_KM2': 'AREA_KM2', });
lyr_TerraIndigena_2.set('fieldImages', {'PERIMETER': 'TextEdit', 'INDI_': 'TextEdit', 'INDI_ID': 'TextEdit', 'BANCO_POPU': 'TextEdit', 'IDENTIFICA': 'TextEdit', 'PORT__DECL': 'TextEdit', 'DEMARCADA': 'TextEdit', 'REG__CRI': 'TextEdit', 'REG__SPU': 'TextEdit', 'TERRA_IND': 'TextEdit', 'GRUPO': 'TextEdit', 'HOMOLOGADA': 'TextEdit', 'SITATUAL': 'TextEdit', 'COD_INDI': 'TextEdit', 'CRITICA': 'TextEdit', 'COD': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_UnidadedeConservao_3.set('fieldImages', {'BIOMA': 'TextEdit', 'NOME_UC': 'TextEdit', 'UF': 'TextEdit', 'JURISDICAO': 'TextEdit', 'TIPO_UC': 'TextEdit', 'CATEGORIA': 'TextEdit', 'SIGLA_CAT': 'TextEdit', 'OBS': 'TextEdit', 'OBS2': 'TextEdit', 'OBS3': 'TextEdit', 'MUNICIPIO': 'TextEdit', 'HECTARES': 'TextEdit', 'AREA': 'TextEdit', 'LEN': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Le_1': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_Fogo2020_4.set('fieldImages', {'DN': 'Range', });
lyr_Fogo2021_5.set('fieldImages', {'DN': 'Range', });
lyr_Fogo2022_6.set('fieldImages', {'DN': 'Range', });
lyr_Fogo2023_7.set('fieldImages', {'DN': 'Range', });
lyr_Fogo2024_8.set('fieldImages', {'DN': 'Range', });
lyr_LimiteMunicipal_9.set('fieldImages', {'CD_MUN': 'TextEdit', 'NM_MUN': 'TextEdit', 'SIGLA': 'TextEdit', 'AREA_KM2': 'TextEdit', });
lyr_TerraIndigena_2.set('fieldLabels', {'PERIMETER': 'inline label - always visible', 'INDI_': 'inline label - always visible', 'INDI_ID': 'inline label - always visible', 'BANCO_POPU': 'inline label - always visible', 'IDENTIFICA': 'inline label - always visible', 'PORT__DECL': 'inline label - always visible', 'DEMARCADA': 'inline label - always visible', 'REG__CRI': 'inline label - always visible', 'REG__SPU': 'inline label - always visible', 'TERRA_IND': 'inline label - always visible', 'GRUPO': 'inline label - always visible', 'HOMOLOGADA': 'inline label - always visible', 'SITATUAL': 'inline label - always visible', 'COD_INDI': 'inline label - always visible', 'CRITICA': 'inline label - always visible', 'COD': 'inline label - always visible', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', });
lyr_UnidadedeConservao_3.set('fieldLabels', {'BIOMA': 'inline label - always visible', 'NOME_UC': 'inline label - always visible', 'UF': 'inline label - always visible', 'JURISDICAO': 'inline label - always visible', 'TIPO_UC': 'inline label - always visible', 'CATEGORIA': 'inline label - always visible', 'SIGLA_CAT': 'inline label - always visible', 'OBS': 'inline label - always visible', 'OBS2': 'inline label - always visible', 'OBS3': 'inline label - always visible', 'MUNICIPIO': 'inline label - always visible', 'HECTARES': 'inline label - always visible', 'AREA': 'inline label - always visible', 'LEN': 'inline label - always visible', 'Shape_Leng': 'inline label - always visible', 'Shape_Le_1': 'inline label - always visible', 'Shape_Area': 'inline label - always visible', });
lyr_Fogo2020_4.set('fieldLabels', {'DN': 'no label', });
lyr_Fogo2021_5.set('fieldLabels', {'DN': 'no label', });
lyr_Fogo2022_6.set('fieldLabels', {'DN': 'no label', });
lyr_Fogo2023_7.set('fieldLabels', {'DN': 'no label', });
lyr_Fogo2024_8.set('fieldLabels', {'DN': 'no label', });
lyr_LimiteMunicipal_9.set('fieldLabels', {'CD_MUN': 'inline label - always visible', 'NM_MUN': 'inline label - always visible', 'SIGLA': 'inline label - always visible', 'AREA_KM2': 'inline label - always visible', });
lyr_LimiteMunicipal_9.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});