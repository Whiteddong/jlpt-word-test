import json

# JSON 파일 읽기
with open('vocabulary_data.json', 'r', encoding='utf-8') as f:
    vocabulary = json.load(f)

# JavaScript 파일로 변환
with open('words.js', 'w', encoding='utf-8') as f:
    f.write('// JLPT 단어 데이터\n')
    f.write('const vocabulary = ')
    f.write(json.dumps(vocabulary, ensure_ascii=False, indent=2))
    f.write(';\n')

print(f"words.js 파일이 생성되었습니다. ({len(vocabulary)}개 단어)")
