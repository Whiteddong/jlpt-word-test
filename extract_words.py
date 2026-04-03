from docx import Document
import json
import re

def clean_text(text):
    """레벨 표시 (N1, N2, N3, N4, N5) 제거"""
    if not text:
        return text
    # N1~N5 제거
    text = re.sub(r'\s*N[1-5]\s*', '', text)
    return text.strip()

def extract_from_tables(file_path, level):
    doc = Document(file_path)

    vocabulary = []
    for table in doc.tables:
        for row_idx, row in enumerate(table.rows):
            cells = [cell.text.strip() for cell in row.cells]

            # 헤더 행 건너뛰기
            if row_idx == 0 or cells[0] == '단어' or not cells[0]:
                continue

            if len(cells) >= 3:
                kanji = clean_text(cells[0])
                hiragana = clean_text(cells[1])
                korean = cells[2].strip()

                # 빈 데이터 건너뛰기
                if not kanji or not hiragana or not korean:
                    continue

                word_entry = {
                    'kanji': kanji,
                    'hiragana': hiragana,
                    'korean': korean,
                    'level': level
                }
                vocabulary.append(word_entry)

    return vocabulary

# 모든 파일에서 단어 추출
all_vocabulary = []

# N5_N4
n5_n4 = extract_from_tables('word/N5_N4.docx', 'N5_N4')
all_vocabulary.extend(n5_n4)

# N3
n3 = extract_from_tables('word/N3.docx', 'N3')
all_vocabulary.extend(n3)

# N2
n2 = extract_from_tables('word/N2_fixed.docx', 'N2')
all_vocabulary.extend(n2)

# JSON 파일로 저장
with open('vocabulary_data.json', 'w', encoding='utf-8') as f:
    json.dump(all_vocabulary, f, ensure_ascii=False, indent=2)

print(f"총 {len(all_vocabulary)}개의 단어를 추출했습니다.")
print(f"\nN5_N4: {len(n5_n4)}개")
print(f"N3: {len(n3)}개")
print(f"N2: {len(n2)}개")
